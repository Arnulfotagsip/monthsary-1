'use client'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { StoryCtx, type Bg } from './StoryContext'
import LoveLetter from './LoveLetter'
import VinylMusicPlayer from './VinylMusicPlayer'
import MemoriesGallery from './MemoriesGallery'
import FlowersSection from './FlowersSection'
import FinalReveal from './FinalReveal'

export default function Story({ setBg }: { setBg: (b: Bg) => void }) {
  const rootRef = useRef<HTMLDivElement>(null)
  return (
    <StoryCtx.Provider value={{ rootRef, setBg }}>
      <motion.div id="story" className="on" ref={rootRef} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.4 }}>
        <LoveLetter />
        <VinylMusicPlayer />
        <MemoriesGallery />
        <FlowersSection />
        <FinalReveal />
      </motion.div>
    </StoryCtx.Provider>
  )
}
