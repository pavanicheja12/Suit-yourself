import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

export default function Privacy() {
  const { t } = useLanguage()

  const sections = [
    { id: 'introduction', title: 'privacy.sections.introduction.title', content: 'privacy.sections.introduction.content' },
    { id: 'dataCollection', title: 'privacy.sections.dataCollection.title', content: 'privacy.sections.dataCollection.content' },
    { id: 'dataUsage', title: 'privacy.sections.dataUsage.title', content: 'privacy.sections.dataUsage.content' },
    { id: 'dataSharing', title: 'privacy.sections.dataSharing.title', content: 'privacy.sections.dataSharing.content' },
    { id: 'dataStorage', title: 'privacy.sections.dataStorage.title', content: 'privacy.sections.dataStorage.content' },
    { id: 'userRights', title: 'privacy.sections.userRights.title', content: 'privacy.sections.userRights.content' },
    { id: 'cookies', title: 'privacy.sections.cookies.title', content: 'privacy.sections.cookies.content' },
    { id: 'security', title: 'privacy.sections.security.title', content: 'privacy.sections.security.content' },
    { id: 'children', title: 'privacy.sections.children.title', content: 'privacy.sections.children.content' },
    { id: 'changes', title: 'privacy.sections.changes.title', content: 'privacy.sections.changes.content' },
    { id: 'contact', title: 'privacy.sections.contact.title', content: 'privacy.sections.contact.content' },
  ]

  return (
    <section
      className="pb-24"
      aria-labelledby="privacy-title"
      role="region"
      aria-label="Privacy Policy"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="privacy-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('privacy.title')}
            </h2>
            <p className="text-ink-light text-lg">
              {t('privacy.subtitle')}
            </p>
            <p className="text-ink-light/60 text-sm mt-4">
              {t('privacy.lastUpdated')} <time dateTime="2025-01-15">January 15, 2025</time>
            </p>
          </header>

          {/* Table of Contents */}
          <nav className="card gradient-wash-indigo rounded-lg p-6 mb-12" aria-label="Table of contents">
            <h3 className="font-heading text-lg font-bold text-indigo mb-4">
              {t('privacy.tocTitle')}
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
              {t('privacy.footerNote')}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}