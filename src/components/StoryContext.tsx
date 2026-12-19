'use client'
import { createContext, useContext, type RefObject } from 'react'
export type Bg = 'pink' | 'bur' | 'cream' | 'photo'
export const StoryCtx = createContext<{ rootRef: RefObject<HTMLDivElement>; setBg: (b: Bg) => void } | null>(null)
export const useStory = () => useContext(StoryCtx)!
