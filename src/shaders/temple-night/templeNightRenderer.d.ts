export function createTempleNightRenderer(canvas: HTMLCanvasElement): {
  reducedMotion: boolean
  render(time: number): void
  resize(): void
  setPointer(x: number, y: number, active: boolean): void
  dispose(): void
}
