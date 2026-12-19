'use client'
import { useEffect, useState } from 'react'
import Section from './Section'
import Reveal from './Reveal'
import { useSeen } from '@/hooks/useSeen'
import { CONFIG } from '@/config/monthsary'

export default function LoveLetter() {
  const [ref, seen] = useSeen<HTMLDivElement>()
  const [text, setText] = useState('')
  useEffect(() => { // typewriter
    if (!seen) return
    let i = 0
    const t = setInterval(() => { i++; setText(CONFIG.letter.slice(0, i)); if (i >= CONFIG.letter.length) clearInterval(t) }, 32)
    return () => clearInterval(t)
  }, [seen])
  return (
    <Section bg="bur" id="sec-letter">
      <Reveal>
        <div className="script" style={{ fontSize: 'clamp(46px,12vw,80px)' }}>Happy 1st</div>
        <h1 style={{ marginTop: -8 }}>MONTHSARY</h1>
      </Reveal>
      <Reveal><div id="paper" ref={ref}>{text}</div></Reveal>
    </Section>
  )
}
