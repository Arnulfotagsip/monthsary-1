'use client'
import { motion } from 'framer-motion'
export default function Stage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div className="stage on" style={{ transition: 'none' }} initial={{ opacity: 0, scale: 0.94, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 1.04 }} transition={{ duration: 0.7 }}>
      {children}
    </motion.div>
  )
}
