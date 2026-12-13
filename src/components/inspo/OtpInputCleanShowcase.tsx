import { useState } from 'react'
import { Check, Loader2, Moon, RotateCcw, ShieldAlert, Sun } from 'lucide-react'
import { OtpInput, type OtpStatus } from './OtpInputClean'

export function OtpInputCleanShowcase() {
  const [value, setValue] = useState('482')
  const [status, setStatus] = useState<OtpStatus>('idle')
  const [separator, setSeparator] = useState(true)
  const [darkStage, setDarkStage] = useState(false)

  const handleComplete = (code: string) => {
    setStatus('verifying')
    window.setTimeout(() => {
      if (code === '123456') {
        setStatus('success')
      } else {
        setStatus('error')
      }
    }, 950)
  }

  const handleReset = () => {
    setStatus('idle')
    setValue('')
  }

  return (
    <div
      data-theme={darkStage ? 'dark' : undefined}
      className={`flex w-full flex-col items-center rounded-xl border p-6 transition-colors duration-200 ${
        darkStage
          ? 'border-white/10 bg-[#0d0d10] text-zinc-100'
          : 'border-[#e6e6e6] bg-[#f8fafc] text-[#171717]'
      }`}
    >
      <div
        className={`w-full max-w-[400px] rounded-2xl border p-6 transition-colors ${
          darkStage
            ? 'border-white/10 bg-[#141418] shadow-xl'
            : 'border-black/10 bg-white shadow-sm'
        }`}
      >
        <div className="mb-4 text-center">
          <h3 className="text-sm font-semibold">Enter verification code</h3>
          <p className={`mt-1 text-xs ${darkStage ? 'text-zinc-400' : 'text-zinc-500'}`}>
            Type <span className="font-mono font-semibold">123456</span> for Verified pill, or any
            other 6 digits for shake &amp; clear.
          </p>
        </div>

        <OtpInput
          length={6}
          separator={separator}
          value={value}
          onChange={(next) => {
            setValue(next)
            if (status !== 'idle') setStatus('idle')
          }}
          onComplete={handleComplete}
          status={status}
          align="center"
          resendIn={12}
          onResend={handleReset}
        />
      </div>

      {/* State Triggers & Mode Switcher */}
      <div
        className={`mt-4 flex flex-wrap items-center justify-center gap-2 border-t pt-3 ${
          darkStage ? 'border-white/10' : 'border-black/10'
        }`}
      >
        <button
          type="button"
          onClick={() => {
            setValue('123456')
            setStatus('verifying')
          }}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            status === 'verifying'
              ? 'border-amber-400/40 bg-amber-500/15 text-amber-400'
              : darkStage
                ? 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
                : 'border-black/10 bg-white text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          <Loader2 className="h-3 w-3" /> Verifying
        </button>

        <button
          type="button"
          onClick={() => {
            setValue('999999')
            setStatus('error')
          }}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            status === 'error'
              ? 'border-rose-400/40 bg-rose-500/15 text-rose-400'
              : darkStage
                ? 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
                : 'border-black/10 bg-white text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          <ShieldAlert className="h-3 w-3" /> Error Shake
        </button>

        <button
          type="button"
          onClick={() => {
            setValue('123456')
            setStatus('success')
          }}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            status === 'success'
              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-400'
              : darkStage
                ? 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
                : 'border-black/10 bg-white text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          <Check className="h-3 w-3" /> Verified Pill
        </button>

        <button
          type="button"
          onClick={handleReset}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            darkStage
              ? 'border-white/15 bg-white/10 text-white hover:bg-white/20'
              : 'border-black/10 bg-white text-zinc-800 hover:bg-zinc-100'
          }`}
        >
          <RotateCcw className="h-3 w-3" /> Reset
        </button>

        <button
          type="button"
          onClick={() => setSeparator((s) => !s)}
          className={`rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            darkStage
              ? 'border-white/15 bg-white/5 text-zinc-300 hover:text-white'
              : 'border-black/10 bg-white text-zinc-700 hover:bg-zinc-100'
          }`}
        >
          Dash: {separator ? 'On' : 'Off'}
        </button>

        <button
          type="button"
          onClick={() => setDarkStage((d) => !d)}
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
            darkStage
              ? 'border-sky-400/40 bg-sky-500/15 text-sky-300'
              : 'border-black/10 bg-white text-zinc-800 hover:bg-zinc-100'
          }`}
        >
          {darkStage ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
          Stage: {darkStage ? 'Dark' : 'Light'}
        </button>
      </div>
    </div>
  )
}
