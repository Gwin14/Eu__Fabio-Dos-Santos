import { useRef, useState } from 'react'

// Copies the address to the clipboard. The icon swap and the text swap are transitions.dev
// recipes (09 icon swap, 04 text states swap); their CSS lives in src/page.css.
export default function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<'a' | 'b'>('a')
  const label = useRef<HTMLSpanElement>(null)
  const timer = useRef<number | undefined>(undefined)

  const swapText = (next: string) => {
    const el = label.current
    if (!el) return
    const dur = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--text-swap-dur')) || 150
    el.classList.add('is-exit')
    window.setTimeout(() => {
      el.textContent = next
      el.classList.remove('is-exit')
      el.classList.add('is-enter-start')
      void el.offsetHeight
      el.classList.remove('is-enter-start')
    }, dur)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
    } catch {
      window.location.href = `mailto:${email}`
      return
    }
    window.clearTimeout(timer.current)
    setState('b')
    swapText('Email copiado')
    timer.current = window.setTimeout(() => {
      setState('a')
      swapText(email)
    }, 2200)
  }

  return (
    <button type="button" className="copy-email" onClick={copy} aria-label={`Copiar o email ${email}`}>
      <span className="t-icon-swap" data-state={state} aria-hidden="true">
        <svg className="t-icon" data-swap="a" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 5.5v-2a1 1 0 0 0-1-1h-6a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2" /></svg>
        <svg className="t-icon" data-swap="b" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m3.5 8.4 2.8 2.8 6.2-6.4" /></svg>
      </span>
      <span className="t-text-swap" ref={label}>{email}</span>
      <span className="sr-only" role="status" aria-live="polite">{state === 'b' ? 'Email copiado' : ''}</span>
    </button>
  )
}
