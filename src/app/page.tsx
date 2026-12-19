'use client'
import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import type { Bg } from '@/components/StoryContext'
import BackgroundMorph from '@/components/BackgroundMorph'
import WelcomeScreen from '@/components/WelcomeScreen'
import DateVerification from '@/components/DateVerification'
import SuccessScreen from '@/components/SuccessScreen'
import Story from '@/components/Story'

// WELCOME -> DATE -> SUCCESS(+ENVELOPE) -> STORY (letter, music, memories, flowers, final)
type Stage = 'welcome' | 'date' | 'success' | 'story'

export default function Page() {
  const [stage, setStage] = useState<Stage>('welcome')
  const [bg, setBg] = useState<Bg>('pink')
  return (
    <main>
      <BackgroundMorph bg={bg} />
      <AnimatePresence mode="wait">
        {stage === 'welcome' && <WelcomeScreen key="w" onYes={() => setStage('date')} />}
        {stage === 'date' && <DateVerification key="d" onSuccess={() => setStage('success')} />}
        {stage === 'success' && <SuccessScreen key="s" onOpened={() => { setBg('bur'); setStage('story') }} />}
        {stage === 'story' && <Story key="st" setBg={setBg} />}
      </AnimatePresence>
    </main>
  )
}
