import { useLanguage } from '../context/LanguageContext'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
}

export default function FAQ() {
  const { t } = useLanguage()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const [activeCategory, setActiveCategory] = useState<string>('all')

  const faqs: FAQItem[] = [
    { id: '1', question: 'faq.q1', answer: 'faq.a1', category: 'booking' },
    { id: '2', question: 'faq.q2', answer: 'faq.a2', category: 'booking' },
    { id: '3', question: 'faq.q3', answer: 'faq.a3', category: 'booking' },
    { id: '4', question: 'faq.q4', answer: 'faq.a4', category: 'tailors' },
    { id: '5', question: 'faq.q5', answer: 'faq.a5', category: 'tailors' },
    { id: '6', question: 'faq.q6', answer: 'faq.a6', category: 'tailors' },
    { id: '7', question: 'faq.q7', answer: 'faq.a7', category: 'fabric' },
    { id: '8', question: 'faq.q8', answer: 'faq.a8', category: 'fabric' },
    { id: '9', question: 'faq.q9', answer: 'faq.a9', category: 'fabric' },
    { id: '10', question: 'faq.q10', answer: 'faq.a10', category: 'saree' },
    { id: '11', question: 'faq.q11', answer: 'faq.a11', category: 'saree' },
    { id: '12', question: 'faq.q12', answer: 'faq.a12', category: 'saree' },
    { id: '13', question: 'faq.q13', answer: 'faq.a13', category: 'payment' },
    { id: '14', question: 'faq.q14', answer: 'faq.a14', category: 'payment' },
    { id: '15', question: 'faq.q15', answer: 'faq.a15', category: 'general' },
  ]

  const categories = [
    { id: 'all', label: 'faq.categories.all' },
    { id: 'booking', label: 'faq.categories.booking' },
    { id: 'tailors', label: 'faq.categories.tailors' },
    { id: 'fabric', label: 'faq.categories.fabric' },
    { id: 'saree', label: 'faq.categories.saree' },
    { id: 'payment', label: 'faq.categories.payment' },
    { id: 'general', label: 'faq.categories.general' },
  ]

  const filteredFAQs = activeCategory === 'all'
    ? faqs
    : faqs.filter(faq => faq.category === activeCategory)

  const toggleFAQ = (index: number) => {
    setOpenIndex(prev => prev === index ? null : index)
  }

  return (
    <section
      className="pb-24"
      aria-labelledby="faq-title"
      role="region"
      aria-label="Frequently Asked Questions"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="faq-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('faq.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('faq.subtitle')}
            </p>
          </header>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center" role="group" aria-label="Filter FAQs by category">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setOpenIndex(null); }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-indigo text-cream'
                    : 'bg-cream dark:bg-indigo/30 text-ink-light hover:bg-indigo/10 dark:hover:bg-indigo/20'
                }`}
                aria-pressed={activeCategory === cat.id}
              >
                {t(cat.label)}
              </button>
            ))}
          </div>

          {/* FAQ List */}
          <div className="space-y-4">
            <AnimatePresence mode="popLayout">
              {filteredFAQs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: index * 0.05, duration: 0.3 }}
                  className="card gradient-wash-indigo rounded-lg overflow-hidden"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-2 focus:ring-indigo focus:ring-offset-2 focus:ring-offset-cream dark:focus:ring-offset-indigo"
                    aria-expanded={openIndex === index}
                    aria-controls={`faq-answer-${faq.id}`}
                  >
                    <span className="font-body font-medium text-indigo pr-4 text-base leading-relaxed">
                      {t(faq.question)}
                    </span>
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={`flex-shrink-0 text-ink-light/50 transition-transform duration-200 ${openIndex === index ? 'rotate-180' : ''}`}
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  <AnimatePresence>
                    {openIndex === index && (
                      <motion.div
                        id={`faq-answer-${faq.id}`}
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-0 border-t border-cream/10 animate-slide-down">
                          <p className="text-ink-light/70 leading-relaxed">
                            {t(faq.answer)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* No results message */}
          {filteredFAQs.length === 0 && (
            <div className="text-center py-12 card gradient-wash-marigold rounded-lg">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-4 text-ink-light/30" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <p className="text-ink-light/60">{t('faq.noResults')}</p>
            </div>
          )}

          {/* Still need help? */}
          <div className="mt-16 card gradient-wash-fuchsia rounded-lg p-8 text-center">
            <h3 className="font-heading text-xl font-bold text-indigo mb-4">
              {t('faq.helpTitle')}
            </h3>
            <p className="text-ink-light/60 mb-6 max-w-xl mx-auto">
              {t('faq.helpDesc')}
            </p>
            <a href="/contact" className="btn-primary inline-block">
              {t('faq.helpButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}