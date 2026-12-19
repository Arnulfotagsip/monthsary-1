'use client'
export default function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  if (src === null) return null
  return (
    <div id="lb" className="on" onClick={onClose}>
      <div style={{ backgroundImage: src ? `url(${src})` : undefined }}>{src ? '' : '🌷'}</div>
    </div>
  )
}
