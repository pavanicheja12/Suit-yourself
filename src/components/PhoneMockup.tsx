import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

const mockupSteps = [
  {
    id: 1,
    titleKey: 'mockup.step1',
    descKey: 'mockup.step1Desc',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
        <circle cx="12" cy="13" r="4" />
        <path d="M12 7v6" />
      </svg>
    ),
    screen: 'camera',
  },
  {
    id: 2,
    titleKey: 'mockup.step2',
    descKey: 'mockup.step2Desc',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
    screen: 'styles',
  },
  {
    id: 3,
    titleKey: 'mockup.step3',
    descKey: 'mockup.step3Desc',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 3v12M3 12h18" />
        <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2z" />
      </svg>
    ),
    screen: 'details',
  },
  {
    id: 4,
    titleKey: 'mockup.step4',
    descKey: 'mockup.step4Desc',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    screen: 'tailors',
  },
  {
    id: 5,
    titleKey: 'mockup.step5',
    descKey: 'mockup.step5Desc',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
    screen: 'track',
  },
]

const styleOptions = [
  { name: 'Kurti', fabric: '2.5m', price: '₹800–1,200', color: '#FF6B5A' },
  { name: 'Anarkali', fabric: '4.5m', price: '₹1,500–2,500', color: '#FFB703' },
  { name: 'Lehenga', fabric: '5.5m', price: '₹2,000–3,500', color: '#14B8A6' },
  { name: 'Co-ord Set', fabric: '3.5m', price: '₹1,200–1,800', color: '#2B2A6B' },
  { name: 'Dress', fabric: '3m', price: '₹1,000–1,600', color: '#D6336C' },
  { name: 'Jacket', fabric: '2m', price: '₹900–1,400', color: '#8B4513' },
]

const tailorMatches = [
  { name: 'Lakshmi Tailors', specialty: 'Kurtis, Anarkalis', rating: 4.9, price: '₹800', slot: 'Tomorrow 10 AM', distance: '1.2 km' },
  { name: 'Meena\'s Stitching', specialty: 'Co-ords, Dresses', rating: 4.7, price: '₹1,000', slot: 'Today 3 PM', distance: '2.5 km' },
  { name: 'Rajesh Boutique', specialty: 'Lehengas, Jackets', rating: 4.8, price: '₹1,800', slot: 'Tomorrow 11 AM', distance: '3.1 km' },
]

const trackingSteps = [
  { key: 'Booked', done: true, current: true },
  { key: 'Measured', done: false, current: false },
  { key: 'Cutting', done: false, current: false },
  { key: 'Stitching', done: false, current: false },
  { key: 'Ready', done: false, current: false },
  { key: 'Delivered', done: false, current: false },
]

export function PhoneMockup() {
  const { t } = useLanguage()
  const [activeStep, setActiveStep] = useState(0)
  const [autoPlay, setAutoPlay] = useState(true)

  useEffect(() => {
    if (!autoPlay) return
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % mockupSteps.length)
    }, 4000)
    return () => clearInterval(interval)
  }, [autoPlay])

  const renderScreen = (screen: string) => {
    switch (screen) {
      case 'camera':
        return (
          <div className="flex flex-col items-center justify-center h-full p-6 gap-4 text-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo to-coral flex items-center justify-center mb-2">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" aria-hidden="true">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
            </div>
            <p className="font-body text-sm text-ink-light px-4">{t('mockup.step1Desc')}</p>
            <button className="btn-primary mt-4 w-full max-w-xs">
              Take Photo / Upload
            </button>
          </div>
        )
      case 'styles':
        return (
          <div className="p-4 space-y-3">
            <p className="font-medium text-ink text-center mb-2">Pick a style in your saree's colors</p>
            <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
              {styleOptions.map((style) => (
                <motion.div
                  key={style.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: styleOptions.indexOf(style) * 0.05 }}
                  className="card p-3 text-center group relative overflow-hidden"
                >
                  <div className="w-full h-16 rounded-xl mb-2 flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${style.color}20, ${style.color}40)` }}>
                    <span className="text-2xl">👗</span>
                  </div>
                  <p className="font-medium text-ink text-sm mb-1">{style.name}</p>
                  <div className="flex items-center justify-center gap-2 text-xs text-ink-light">
                    <span className="badge bg-ink/5">{style.fabric}</span>
                    <span>{style.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )
      case 'details':
        return (
          <div className="p-4 space-y-4">
            <div className="text-center">
              <div className="w-24 h-32 mx-auto rounded-xl bg-gradient-to-b from-coral/20 to-indigo/20 flex items-center justify-center mb-3 relative">
                <span className="text-4xl">👗</span>
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-8 h-1 rounded-full" style={{ background: '#D6336C' }} />
              </div>
              <p className="font-heading text-lg text-ink">Kurti - Your Selection</p>
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-ink">Customize Details</h4>
              <div className="grid grid-cols-2 gap-3">
                {['Neckline', 'Sleeves', 'Border', 'Pallu'].map((opt) => (
                  <button key={opt} className="btn-secondary text-sm py-2 justify-start gap-2">
                    {opt}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto">
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )
      case 'tailors':
        return (
          <div className="p-4 space-y-3">
            <p className="font-medium text-ink">Nearby tailors for Kurti</p>
            <div className="space-y-3 max-h-72 overflow-y-auto">
              {tailorMatches.map((tailor) => (
                <div key={tailor.name} className="card p-3 flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-indigo/10 flex items-center justify-center text-2xl flex-shrink-0">🧵</div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-ink truncate">{tailor.name}</p>
                    <p className="text-sm text-ink-light">{tailor.specialty}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-ink-light">
                      <span className="flex items-center gap-1 text-marigold">★ {tailor.rating}</span>
                      <span>{tailor.price}</span>
                      <span>{tailor.slot}</span>
                      <span className="text-teal">{tailor.distance}</span>
                    </div>
                  </div>
                  <button className="btn-primary text-sm px-4 py-2 whitespace-nowrap">Book</button>
                </div>
              ))}
            </div>
          </div>
        )
      case 'track':
        return (
          <div className="p-4 space-y-4">
            <p className="font-medium text-ink">Order #SY-2024-001234</p>
            <div className="space-y-3">
              {trackingSteps.map((step, i) => (
                <div
                  key={step.key}
                  className={`flex items-center gap-3 ${step.done ? 'opacity-100' : 'opacity-50'} ${step.current ? 'animate-pulse-soft' : ''}`}
                >
                  <div className="relative flex-shrink-0">
                    <div className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all"
                      style={{
                        borderColor: step.done ? '#14B8A6' : '#1B1B2F30',
                        background: step.done ? '#14B8A6' : 'transparent',
                      }}
                    >
                      {step.done && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3"><polyline points="20 6 9 17 4 12" /></svg>}
                    </div>
                    {/* Connecting line */}
                    {i < trackingSteps.length - 1 && (
                      <div className="absolute left-3 top-8 w-0.5 h-12" style={{ background: step.done ? '#14B8A6' : '#1B1B2F15' }} />
                    )}
                  </div>
                  <span className="font-medium text-sm" style={{ color: step.done ? '#14B8A6' : '#1B1B2F' }}>
                    {step.key}
                  </span>
                  {step.current && <span className="badge bg-indigo/10 text-indigo text-xs ml-auto">Current</span>}
                </div>
              ))}
            </div>
            <button className="btn-secondary w-full text-sm mt-2">Share Before & After</button>
            <div className="pt-4 border-t border-ink/10">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded border-ink/30 text-indigo focus:ring-indigo" />
                <span className="text-sm text-ink-light">Keep the memory — save photo & note</span>
              </label>
              <p className="text-xs text-ink-light mt-2 text-center">Reuse what you love ♻️</p>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <section className="section bg-cream dark:bg-indigo" aria-labelledby="mockup-title">
      <div className="container-main">
        <header className="text-center max-w-2xl mx-auto mb-12">
          <h2 id="mockup-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
            {t('saree.title')} App Flow
          </h2>
          <p className="text-ink-light text-lg">
            From photo to perfect fit — five simple steps.
          </p>
        </header>

        <div className="grid lg:grid-cols-[1fr_320px] gap-8 lg:gap-12 items-start">
          {/* Step indicators */}
          <div className="hidden lg:block sticky top-24">
            <nav className="space-y-4" aria-label="App flow steps">
              {mockupSteps.map((step, index) => (
                <button
                  key={step.id}
                  onClick={() => { setActiveStep(index); setAutoPlay(false); }}
                  className={`w-full flex items-start gap-4 p-3 rounded-xl transition-all duration-300 text-left ${
                    activeStep === index
                      ? 'bg-indigo/10 dark:bg-indigo/30 border-2 border-indigo'
                      : 'hover:bg-ink/5 dark:hover:bg-ink/10 border-2 border-transparent'
                  }`}
                  aria-current={activeStep === index ? 'step' : undefined}
                >
                  <div className={`flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                    activeStep === index
                      ? 'bg-indigo text-cream'
                      : 'bg-ink/5 text-ink-light'
                  }`}>
                    {step.icon}
                  </div>
                  <div>
                    <p className="font-medium text-sm" style={{ color: activeStep === index ? '#2B2A6B' : '#1B1B2F' }}>
                      {t(step.titleKey)}
                    </p>
                    <p className="text-xs text-ink-light mt-0.5 line-clamp-2">{t(step.descKey)}</p>
                  </div>
                </button>
              ))}
            </nav>

            {/* Auto-play toggle */}
            <label className="flex items-center gap-2 mt-6 p-3 rounded-xl bg-ink/5 dark:bg-ink/10 cursor-pointer">
              <input
                type="checkbox"
                checked={autoPlay}
                onChange={(e) => setAutoPlay(e.target.checked)}
                className="w-4 h-4 rounded border-ink/30 text-indigo focus:ring-indigo"
              />
              <span className="text-sm text-ink-light">Auto-play demo</span>
            </label>
          </div>

          {/* Phone frame */}
          <div className="relative max-w-sm mx-auto lg:mx-0">
            <div className="relative">
              {/* Phone frame */}
              <div className="relative" style={{
                width: '100%',
                aspectRatio: '375 / 812',
                maxWidth: '320px',
                margin: '0 auto',
                borderRadius: '32px',
                background: 'linear-gradient(145deg, #1a1a2e, #0f0f1a)',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5), 0 0 0 8px rgba(255,255,255,0.05), inset 0 0 0 1px rgba(255,255,255,0.1)',
                position: 'relative',
                overflow: 'hidden',
              }}>
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-black rounded-b-xl z-10" style={{ top: '8px' }} aria-hidden="true" />

                {/* Screen */}
                <div className="absolute inset-0 p-2 pt-6 pb-8 bg-white dark:bg-indigo/20 rounded-[24px] overflow-hidden" style={{ top: '4px', left: '4px', right: '4px', bottom: '4px' }}>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="h-full rounded-xl overflow-hidden"
                    >
                      {renderScreen(mockupSteps[activeStep].screen)}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Home indicator */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-24 h-1 bg-white/30 rounded-full" aria-hidden="true" />
              </div>

              {/* Floating labels for mobile */}
              <div className="lg:hidden mt-6 space-y-3">
                {mockupSteps.map((step, index) => (
                  <button
                    key={step.id}
                    onClick={() => { setActiveStep(index); setAutoPlay(false); }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                      activeStep === index
                        ? 'bg-indigo/10 dark:bg-indigo/30 border border-indigo'
                        : 'bg-white dark:bg-indigo/20 border border-ink/10'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      activeStep === index ? 'bg-indigo text-cream' : 'bg-ink/5 text-ink-light'
                    }`}>
                      {step.icon}
                    </div>
                    <span className="font-medium text-sm">{t(step.titleKey)}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Keep memory note */}
        <div className="mt-12 max-w-2xl mx-auto text-center">
          <div className="card gradient-wash-fuchsia">
            <div className="flex items-center justify-center gap-2 mb-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-fuchsia" aria-hidden="true">
                <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                <path d="M9 17v-5" />
                <path d="M15 17v-5" />
              </svg>
              <h3 className="font-heading text-lg font-semibold text-ink">{t('mockup.keepMemory')}</h3>
            </div>
            <p className="text-ink-light text-sm max-w-md mx-auto">{t('mockup.keepMemoryDesc')}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'