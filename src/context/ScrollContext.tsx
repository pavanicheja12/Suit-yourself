import { createContext, useContext, useState, useEffect, ReactNode } from 'react'

interface ScrollContextType {
  scrollY: number
  scrollProgress: (start: number, end: number) => number
  isInView: (element: HTMLElement | null, threshold?: number) => boolean
}

const ScrollContext = createContext<ScrollContextType | undefined>(undefined)

export function ScrollProvider({ children }: { children: ReactNode }) {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollProgress = (start: number, end: number): number => {
    const progress = (scrollY - start) / (end - start)
    return Math.max(0, Math.min(1, progress))
  }

  const isInView = (element: HTMLElement | null, threshold = 0.1): boolean => {
    if (!element) return false
    const rect = element.getBoundingClientRect()
    const windowHeight = window.innerHeight
    return rect.top < windowHeight * (1 - threshold) && rect.bottom > windowHeight * threshold
  }

  return (
    <ScrollContext.Provider value={{ scrollY, scrollProgress, isInView }}>
      {children}
    </ScrollContext.Provider>
  )
}

export function useScroll() {
  const context = useContext(ScrollContext)
  if (!context) {
    throw new Error('useScroll must be used within a ScrollProvider')
  }
  return context
}