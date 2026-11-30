import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

export default function Terms() {
  const { t } = useLanguage()

  const sections = [
    { id: 'acceptance', title: 'terms.sections.acceptance.title', content: 'terms.sections.acceptance.content' },
    { id: 'services', title: 'terms.sections.services.title', content: 'terms.sections.services.content' },
    { id: 'userAccounts', title: 'terms.sections.userAccounts.title', content: 'terms.sections.userAccounts.content' },
    { id: 'booking', title: 'terms.sections.booking.title', content: 'terms.sections.booking.content' },
    { id: 'payments', title: 'terms.sections.payments.title', content: 'terms.sections.payments.content' },
    { id: 'cancellation', title: 'terms.sections.cancellation.title', content: 'terms.sections.cancellation.content' },
    { id: 'tailorTerms', title: 'terms.sections.tailorTerms.title', content: 'terms.sections.tailorTerms.content' },
    { id: 'intellectualProperty', title: 'terms.sections.intellectualProperty.title', content: 'terms.sections.intellectualProperty.content' },
    { id: 'userContent', title: 'terms.sections.userContent.title', content: 'terms.sections.userContent.content' },
    { id: 'disclaimer', title: 'terms.sections.disclaimer.title', content: 'terms.sections.disclaimer.content' },
    { id: 'limitation', title: 'terms.sections.limitation.title', content: 'terms.sections.limitation.content' },
    { id: 'indemnification', title: 'terms.sections.indemnification.title', content: 'terms.sections.indemnification.content' },
    { id: 'termination', title: 'terms.sections.termination.title', content: 'terms.sections.termination.content' },
    { id: 'governingLaw', title: 'terms.sections.governingLaw.title', content: 'terms.sections.governingLaw.content' },
    { id: 'changes', title: 'terms.sections.changes.title', content: 'terms.sections.changes.content' },
    { id: 'contact', title: 'terms.sections.contact.title', content: 'terms.sections.contact.content' },
  ]

  return (
    <section
      className="pb-24"
      aria-labelledby="terms-title"
      role="region"
      aria-label="Terms of Service"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="terms-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('terms.title')}
            </h2>
            <p className="text-ink-light text-lg">
              {t('terms.subtitle')}
            </p>
            <p className="text-ink-light/60 text-sm mt-4">
              {t('terms.lastUpdated')} <time dateTime="2025-01-15">January 15, 2025</time>
            </p>
          </header>

          {/* Table of Contents */}
          <nav className="card gradient-wash-indigo rounded-lg p-6 mb-12" aria-label="Table of contents">
            <h3 className="font-heading text-lg font-bold text-indigo mb-4">
              {t('terms.tocTitle')}
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="text-ink-light/70 hover:text-indigo transition-colors block py-1 px-2 rounded"
                  >
                    {t(section.title)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content Sections */}
          <div className="space-y-12">
            {sections.map((section, index) => (
              <motion.section
                key={section.id}
                id={section.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                className="prose max-w-none"
                aria-labelledby={`${section.id}-title`}
              >
                <h3 id={`${section.id}-title`} className="font-heading text-2xl font-bold text-indigo mb-4 pb-2 border-b border-cream/10">
                  {t(section.title)}
                </h3>
                <div className="text-ink-light/70 leading-relaxed space-y-4">
                  {t(section.content).split('\n\n').map((paragraph, pIndex) => (
                    <p key={pIndex}>{paragraph}</p>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>

          {/* Footer Note */}
          <div className="mt-16 pt-8 border-t border-cream/10 card gradient-wash-marigold rounded-lg p-6">
            <p className="text-ink-light/70 text-center">
              {t('terms.footerNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}