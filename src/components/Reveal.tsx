'use client'
import { motion } from 'framer-motion'
import { useStory } from './StoryContext'
export default function Reveal({ children, delay = 0, style, className }: { children: React.ReactNode; delay?: number; style?: React.ComponentProps<typeof motion.div>['style']; className?: string }) {
  const { rootRef } = useStory()
  return (
    <motion.div className={className} style={style} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ root: rootRef, once: true, amount: 0.25 }} transition={{ duration: 1, delay }}>
      {children}
    </motion.div>
  )
}
