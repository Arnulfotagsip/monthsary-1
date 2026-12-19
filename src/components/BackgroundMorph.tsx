'use client'
import { useEffect, useState } from 'react'
import type { Bg } from './StoryContext'
// Smooth pink -> burgundy -> cream -> photo morph (CSS transitions in globals.css) + floating decor
export default function BackgroundMorph({ bg }: { bg: Bg }) {
  const [items, setItems] = useState<{ c: string; s: React.CSSProperties }[]>([])
  useEffect(() => {
    setItems(Array.from({ length: 14 }, (_, i) => ({ c: ['✦', '♥', '✧', '★'][i % 4], s: { left: `${Math.random() * 100}vw`, fontSize: 12 + Math.random() * 16, animationDuration: `${14 + Math.random() * 14}s`, animationDelay: `-${Math.random() * 20}s` } })))
  }, [])
  return (
    <>
      <div id="bg" className={bg === 'pink' ? '' : bg} />
      <div>{items.map((f, i) => <div key={i} className="fl" style={f.s}>{f.c}</div>)}</div>
    </>
  )
}
