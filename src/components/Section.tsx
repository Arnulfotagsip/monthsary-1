'use client'
import { useEffect, useRef } from 'react'
import { useStory, type Bg } from './StoryContext'
// Full-height story section; morphs the page background when it reaches the middle of the screen
export default function Section({ bg, id, style, children }: { bg: Bg; id?: string; style?: React.CSSProperties; children: React.ReactNode }) {
  const { rootRef, setBg } = useStory()
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setBg(bg) }, { root: rootRef.current, rootMargin: '-50% 0px -49% 0px' })
    io.observe(el)
    return () => io.disconnect()
  }, [bg, rootRef, setBg])
  return <section ref={ref} id={id} style={style}>{children}</section>
}
