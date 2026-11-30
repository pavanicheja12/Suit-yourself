'use client'

import { Canvas } from '@react-three/fiber'
import { ScrollControls } from '@react-three/drei'
import { Html } from '@react-three/drei'
import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useLanguage } from '../context/LanguageContext'

// Scene configuration - 3 beats
const SCENE_CONFIG = {
  beats: [
    { id: 'find', label: 'hero.find', text: 'hero.findText', target: 'boy', progress: 0 },
    { id: 'choose', label: 'hero.choose', text: 'hero.chooseText', target: 'tailor', progress: 0.5 },
    { id: 'wear', label: 'hero.wear', text: 'hero.wearText', target: 'man', progress: 1 },
  ],
  cameraPositions: {
    start: [0, 1.6, 4],
    boy: [0.5, 1.3, 3],
    tailor: [-1.5, 1.5, 3.5],
    man: [0, 1.7, 3.5],
  },
  cameraTargets: {
    start: [0, 1.4, 0],
    boy: [0.8, 1.2, 0],
    tailor: [-1, 1.2, -0.5],
    man: [0, 1.5, 0],
  },
}

export function HeroScene1() {
  const { t } = useLanguage()
  const canvasRef = useRef<HTMLDivElement>(null)
  const [currentBeat, setCurrentBeat] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const viewportHeight = window.innerHeight
      const progress = scrollY / (viewportHeight * 2)

      if (progress < 0.33) setCurrentBeat(0)
      else if (progress < 0.66) setCurrentBeat(1)
      else setCurrentBeat(2)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section
      ref={canvasRef}
      className="relative min-h-screen w-full overflow-hidden"
      aria-labelledby="hero-title"
      role="region"
      aria-label="Hero scene: Quality and trust"
    >
      {/* Poster/fallback image */}
      <div className="absolute inset-0 z-0 bg-cream gradient-wash-indigo" aria-hidden="true" />

      {/* Three.js Canvas */}
      <div className="absolute inset-0 z-10" style={{ touchAction: 'none' }}>
        <Canvas
          camera={{ position: [...SCENE_CONFIG.cameraPositions.start] as [number, number, number], fov: 45 }}
          shadows
          gl={{ preserveDrawingBuffer: true, alpha: true, antialias: true }}
          style={{ touchAction: 'none' }}
        >
          <ScrollControls>
            <ambientLight intensity={0.5} color="#FFF8EF" />
            <directionalLight position={[5, 10, 5]} intensity={2.5} color="#FFF8DC" />
            <directionalLight position={[-5, 5, -5]} intensity={0.8} color="#FFE4B5" />
          </ScrollControls>
        </Canvas>
      </div>

      {/* Beat indicator overlay */}
      <Html
        transform
        position={[0, 2.8, 0]}
        scale={0.015}
        zIndexRange={[100, 100]}
        occlude={false}
      >
        <div className="flex flex-col items-center gap-2 pointer-events-none">
          {SCENE_CONFIG.beats.map((beat) => (
            <motion.div
              key={beat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{
                opacity: currentBeat === SCENE_CONFIG.beats.indexOf(beat) ? 1 : 0.3,
                y: 0,
                scale: currentBeat === SCENE_CONFIG.beats.indexOf(beat) ? 1 : 0.95,
              }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center px-4 py-2"
            >
              <p className="font-heading text-2xl font-bold text-indigo mb-1">
                {t(beat.label)}
              </p>
              <p className="font-body text-base text-ink-light max-w-xs">
                {t(beat.text)}
              </p>
            </motion.div>
          ))}
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.5 }}
            className="btn-primary mt-4"
            onClick={() => window.dispatchEvent(new CustomEvent('hero-cta-click'))}
          >
            {t('hero.cta')}
          </motion.button>
        </div>
      </Html>

      {/* Accessible text content (for screen readers and fallback) */}
      <div className="sr-only" id="hero-title">
        <h1>{t('hero.tagline')}</h1>
        <p>{t('hero.findText')}</p>
        <p>{t('hero.chooseText')}</p>
        <p>{t('hero.wearText')}</p>
      </div>
    </section>
  )
}