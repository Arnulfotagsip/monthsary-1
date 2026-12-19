'use client'
import { useMemo, useState } from 'react'
import Section from './Section'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { useSeen } from '@/hooks/useSeen'
import { tulips2 } from '@/lib/svg'
import { CONFIG } from '@/config/monthsary'

const TILT = [-3, 2, -2, 3, -1, 2]

export default function FlowersSection() {
  const [fl, flSeen] = useSeen<HTMLDivElement>()
  const [her, herSeen] = useSeen<HTMLDivElement>()
  const [open, setOpen] = useState<string | null>(null)
  const svg = useMemo(() => tulips2(), [])
  // the 'go' class un-pauses the growing animation once the bouquet is on screen
  const html = flSeen ? svg.replace("id='bq'", "id='bq' class='go'") : svg
  return (
    <Section bg="cream" style={{ color: 'var(--bur)' }}>
      <Reveal><h2 className="script" style={{ fontSize: 'clamp(54px,14vw,100px)' }}>Flowers for you</h2></Reveal>
      <div id="fl" ref={fl} dangerouslySetInnerHTML={{ __html: html }} />
      <Reveal><h3 className="script" style={{ fontSize: 'clamp(38px,10vw,56px)', marginTop: 10 }}>My favorite you</h3></Reveal>
      <div id="her" ref={her} className={herSeen ? 'in' : ''}>
        {CONFIG.her.map((p, i) => (
          <div key={i} className="pc" style={{ '--i': i, '--r': `${TILT[i % 6]}deg` } as React.CSSProperties} onClick={() => setOpen(p.src)}>
            <div className="ph" style={{ backgroundImage: p.src ? `url(${p.src})` : `linear-gradient(135deg,hsl(${345 + i * 8} 70% ${80 - i * 3}%),#c1121f)` }}>{p.src ? '' : '🌷'}</div>
            <span>{p.caption}</span>
          </div>
        ))}
      </div>
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </Section>
  )
}
