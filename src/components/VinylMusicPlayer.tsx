'use client'
import { useRef, useState } from 'react'
import Section from './Section'
import Reveal from './Reveal'
import { CONFIG } from '@/config/monthsary'

const fmt = (t: number) => (isFinite(t) ? `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}` : '0:00')

export default function VinylMusicPlayer() {
  const { song } = CONFIG
  const au = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [cur, setCur] = useState(0)
  const [dur, setDur] = useState(0)
  const toggle = () => { const a = au.current; if (!a) return; if (a.paused) a.play().catch(() => {}); else a.pause() }
  const seek = (v: number) => { const a = au.current; if (a && dur) a.currentTime = (v / 100) * dur }
  const cover = `url(${song.cover}) center/cover`
  return (
    <Section bg="bur">
      <Reveal>
        <div id="player">
          <div id="album" style={{ background: cover }} />
          <div id="vinyl" className={playing ? 'play' : ''} style={{ '--lbl': cover } as React.CSSProperties} onClick={toggle} title="Play / pause" />
        </div>
      </Reveal>
      <Reveal>
        <h2 style={{ font: "900 28px 'Playfair Display'" }}>{song.title}</h2>
        <p style={{ letterSpacing: '.15em' }}>{song.artist.toUpperCase()}</p>
      </Reveal>
      <input id="bar" type="range" min={0} max={100} step={0.1} value={dur ? (cur / dur) * 100 : 0} onChange={(e) => seek(+e.target.value)} />
      <div className="ctl"><span>{fmt(cur)}</span><button onClick={toggle}>{playing ? '❚❚' : '▶'}</button><span>{fmt(dur)}</span></div>
      <p className="sub" style={{ opacity: 0.8 }}>CLICK THE RECORD ICON TO PLAY THE MUSIC</p>
      <audio ref={au} src={song.src} preload="metadata" onLoadedMetadata={(e) => setDur(e.currentTarget.duration)} onTimeUpdate={(e) => setCur(e.currentTarget.currentTime)} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
    </Section>
  )
}
