'use client'
import { catSVG, type Mood } from '@/lib/svg'
export default function Cat({ mood = 'calm', n = 0, hop = false, size }: { mood?: Mood; n?: number; hop?: boolean; size?: number }) {
  return <div className={`cat${hop ? ' hop' : ''}`} style={size ? { width: size } : undefined} dangerouslySetInnerHTML={{ __html: catSVG(mood, n) }} />
}
