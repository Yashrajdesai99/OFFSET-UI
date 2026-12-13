// Procedural Web Audio harmonic synth inspired by refractive glass acoustics.
// Strictly opt-in: never triggers outside explicit user toggle / gesture.

class TesseraAudioEngine {
  private ctx: AudioContext | null = null
  private enabled = false
  private lastNoteAt = 0

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AC) return null
      this.ctx = new AC()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume().catch(() => {})
    }
    return this.ctx
  }

  public isEnabled(): boolean {
    return this.enabled
  }

  public toggle(): boolean {
    this.enabled = !this.enabled
    if (this.enabled) {
      const ctx = this.ensureContext()
      if (ctx) this.playPulse(440, 0.14, 0.045)
    }
    return this.enabled
  }

  public setEnabled(next: boolean): void {
    this.enabled = next
    if (next) this.ensureContext()
  }

  public playMatrixHover(col: number, row: number, isPinned = false): void {
    if (!this.enabled) return
    const now = performance.now()
    if (now - this.lastNoteAt < (isPinned ? 45 : 75)) return
    this.lastNoteAt = now

    // Dorian / pentatonic glass marimba frequencies across columns + octave shift by row
    const scale = [196.0, 220.0, 261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25]
    const base = scale[Math.abs(col) % scale.length]
    const mult = row < 3 ? 1.5 : row > 6 ? 0.75 : 1.0
    this.playPulse(base * mult, isPinned ? 0.24 : 0.14, isPinned ? 0.042 : 0.02)
  }

  public playPinSelect(): void {
    if (!this.enabled) return
    this.playPulse(523.25, 0.18, 0.045)
    window.setTimeout(() => this.playPulse(659.25, 0.22, 0.036), 45)
  }

  public playSceneShift(sceneIdx: number): void {
    if (!this.enabled) return
    const freqs = [293.66, 349.23, 440.0]
    this.playPulse(freqs[sceneIdx % freqs.length] ?? 329.63, 0.28, 0.045)
  }

  private playPulse(freq: number, durationSec: number, peakGain: number): void {
    const ctx = this.ensureContext()
    if (!ctx || ctx.state !== 'running') return
    try {
      const now = ctx.currentTime
      const osc = ctx.createOscillator()
      const filter = ctx.createBiquadFilter()
      const gain = ctx.createGain()

      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, now)
      filter.type = 'lowpass'
      filter.frequency.setValueAtTime(freq * 3.2, now)

      gain.gain.setValueAtTime(0.0001, now)
      gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012)
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec)

      osc.connect(filter)
      filter.connect(gain)
      gain.connect(ctx.destination)

      osc.start(now)
      osc.stop(now + durationSec + 0.02)
    } catch {
      // Ignore transient Web Audio errors if blocked by browser autoplay rules
    }
  }
}

export const tesseraAudio = new TesseraAudioEngine()
