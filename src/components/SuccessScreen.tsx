'use client'
import Stage from './Stage'
import Cat from './Cat'
import EnvelopeAnimation from './EnvelopeAnimation'
export default function SuccessScreen({ onOpened }: { onOpened: () => void }) {
  return (
    <Stage>
      <Cat mood="happy" size={130} />
      <h1 style={{ fontSize: 'clamp(34px,9vw,60px)' }}>YEHEY! YOU GOT IT</h1>
      <EnvelopeAnimation onOpened={onOpened} />
    </Stage>
  )
}
