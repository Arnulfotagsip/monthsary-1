'use client'
import Section from './Section'
import Reveal from './Reveal'
import { CONFIG } from '@/config/monthsary'

export default function FinalReveal() {
  const bgImg = CONFIG.finalPhoto ? `url(${CONFIG.finalPhoto})` : 'linear-gradient(135deg,#a63a3a,#451616)'
  return (
    <Section bg="photo" id="final" style={{ backgroundImage: bgImg, filter: 'sepia(.25) saturate(1.1)' }}>
      <Reveal><h2 className="script big">{CONFIG.finalTitle}</h2></Reveal>
      <Reveal delay={0.5}><p className="sub" style={{ color: 'var(--cream)', fontSize: 'clamp(15px,3.6vw,22px)' }}>{CONFIG.finalSubtitle}</p></Reveal>
    </Section>
  )
}
