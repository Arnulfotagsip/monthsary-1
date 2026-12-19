'use client'
import { useCallback, useEffect, useRef, useState } from 'react'
import Stage from './Stage'
import Cat from './Cat'
import { CONFIG } from '@/config/monthsary'

const KEYS = '123456789*0#'.split('')

export default function DateVerification({ onSuccess }: { onSuccess: () => void }) {
  const [val, setVal] = useState('')
  const [msg, setMsg] = useState('')
  const [shake, setShake] = useState(false)
  const cb = useRef(onSuccess)
  cb.current = onSuccess

  // * = backspace, # = clear
  const press = useCallback((k: string) => {
    setMsg('')
    setVal((v) => (k === '*' ? v.slice(0, -1) : k === '#' ? '' : v.length < 6 ? v + k : v))
  }, [])

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (/^\d$/.test(e.key)) press(e.key); if (e.key === 'Backspace') press('*'); if (e.key === 'Delete') press('#') }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [press])

  useEffect(() => {
    if (val.length < 6) return
    if (val === CONFIG.monthsary) {
      setMsg('✨ CORRECT! ✨')
      const t = setTimeout(() => cb.current(), 700)
      return () => clearTimeout(t)
    }
    setMsg(CONFIG.wrongMessage); setShake(true)
    const t = setTimeout(() => { setShake(false); setVal('') }, 700)
    return () => clearTimeout(t)
  }, [val])

  return (
    <Stage>
      <Cat mood="confused" size={120} />
      <p className="sub" style={{ fontSize: 20 }}>ENTER THE DATE OF OUR MONTHSARY<br /><small>(MMDDYY)</small></p>
      <div id="disp" className={shake ? 'shake' : ''}>{Array.from({ length: 6 }, (_, i) => <span key={i}>{val[i] || ''}</span>)}</div>
      <div id="msg">{msg}</div>
      <div id="pad">{KEYS.map((k) => <button key={k} onClick={() => press(k)}>{k}</button>)}</div>
      <div style={{ fontSize: 26 }}>♥ ✦ ✧</div>
    </Stage>
  )
}
