'use client'
import { useState } from 'react'
import Stage from './Stage'
import Cat from './Cat'
import { CONFIG } from '@/config/monthsary'
import type { Mood } from '@/lib/svg'

const SAYS = ['Are you sure? 🥺', 'Pretty please? 🐾', 'I made this just for you 💌', 'Meow... just one peek?', "Don't break my heart 💔"]

export default function WelcomeScreen({ onYes }: { onYes: () => void }) {
  const [mood, setMood] = useState<Mood>('calm')
  const [n, setN] = useState(0)
  const [bub, setBub] = useState({ t: '', k: 0 })
  const [hop, setHop] = useState(false)
  const say = (t: string) => setBub((b) => ({ t, k: b.k + 1 }))
  const no = () => { say(SAYS[n % SAYS.length]); setMood('sad'); setN(n + 1) }
  const yes = () => { setMood('happy'); setHop(true); say('Yay!! 💕'); setTimeout(onYes, 1200) }
  return (
    <Stage>
      <div style={{ position: 'relative' }}>
        {bub.t && <div key={bub.k} id="bub" className="show">{bub.t}</div>}
        <Cat mood={mood} n={n} hop={hop} />
      </div>
      <h1 className="rise" style={{ animationDelay: '.3s' }}>{CONFIG.welcomeTitle}</h1>
      <p className="sub rise" style={{ animationDelay: '.6s' }}>I HAVE A LITTLE SURPRISE FOR YOU. WOULD YOU LIKE TO SEE IT?</p>
      <div className="row rise" style={{ animationDelay: '.9s' }}>
        <button className="btn" id="yes" onClick={yes}>YES</button>
        <button className="btn" id="no" onClick={no}>NO</button>
      </div>
    </Stage>
  )
}
