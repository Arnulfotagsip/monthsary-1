'use client'
import { useRef, useState } from 'react'
// Wax seal breaks -> flap rotates (rotateX) -> letter slides out. Styles: #env in globals.css
export default function EnvelopeAnimation({ onOpened }: { onOpened: () => void }) {
  const [open, setOpen] = useState(false)
  const cb = useRef(onOpened)
  cb.current = onOpened
  const click = () => { if (open) return; setOpen(true); setTimeout(() => cb.current(), 2600) }
  return (
    <>
      <div id="env" className={open ? 'open' : ''} onClick={click}>
        <div className="body"><div className="paper" /><div className="front" /></div>
        <div className="flap" />
        <div id="seal">♥</div>
      </div>
      <p className="sub">{open ? '✉ ♥ ✉' : 'CLICK THE ENVELOPE TO OPEN'}</p>
    </>
  )
}
