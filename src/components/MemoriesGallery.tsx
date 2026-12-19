'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import Section from './Section'
import Reveal from './Reveal'
import Lightbox from './Lightbox'
import { useStory } from './StoryContext'
import { CONFIG } from '@/config/monthsary'

const ROT = [-6, 4, -3, 7, -5, 3]

export default function MemoriesGallery() {
  const { rootRef } = useStory()
  const [open, setOpen] = useState<string | null>(null)
  return (
    <Section bg="bur">
      <Reveal><h2 className="script" style={{ fontSize: 'clamp(54px,14vw,100px)' }}>Our memories</h2></Reveal>
      <div id="grid">
        {CONFIG.memories.map((m, i) => (
          <motion.div key={i} className="stamp" initial={{ opacity: 0, y: 50, rotate: ROT[i % 6] }} whileInView={{ opacity: 1, y: 0, rotate: ROT[i % 6] }} viewport={{ root: rootRef, once: true, amount: 0.2 }} transition={{ duration: 0.9, delay: (i % 2) * 0.15 }} onClick={() => setOpen(m.src)}>
            <div style={{ backgroundImage: `url(${m.src})` }} />
          </motion.div>
        ))}
      </div>
      <Lightbox src={open} onClose={() => setOpen(null)} />
    </Section>
  )
}
