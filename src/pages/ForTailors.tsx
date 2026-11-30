import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

interface Benefit {
  id: string
  icon: string
  title: string
  description: string
}

interface Feature {
  id: string
  title: string
  description: string
}

export default function ForTailors() {
  const { t } = useLanguage()

  const benefits: Benefit[] = [
    { id: 'leads', icon: '📋', title: 'forTailors.benefits.leads.title', description: 'forTailors.benefits.leads.description' },
    { id: 'profile', icon: '👤', title: 'forTailors.benefits.profile.title', description: 'forTailors.benefits.profile.description' },
    { id: 'orders', icon: '📦', title: 'forTailors.benefits.orders.title', description: 'forTailors.benefits.orders.description' },
    { id: 'payments', icon: '💳', title: 'forTailors.benefits.payments.title', description: 'forTailors.benefits.payments.description' },
    { id: 'reviews', icon: '⭐', title: 'forTailors.benefits.reviews.title', description: 'forTailors.benefits.reviews.description' },
    { id: 'growth', icon: '📈', title: 'forTailors.benefits.growth.title', description: 'forTailors.benefits.growth.description' },
  ]

  const features: Feature[] = [
    { id: 'dashboard', title: 'forTailors.features.dashboard.title', description: 'forTailors.features.dashboard.description' },
    { id: 'booking', title: 'forTailors.features.booking.title', description: 'forTailors.features.booking.description' },
    { id: 'measurements', title: 'forTailors.features.measurements.title', description: 'forTailors.features.measurements.description' },
    { id: 'fabric', title: 'forTailors.features.fabric.title', description: 'forTailors.features.fabric.description' },
    { id: 'communication', title: 'forTailors.features.communication.title', description: 'forTailors.features.communication.description' },
    { id: 'analytics', title: 'forTailors.features.analytics.title', description: 'forTailors.features.analytics.description' },
  ]

  const steps = [
    { step: 1, title: 'forTailors.steps.step1', desc: 'forTailors.steps.step1Desc' },
    { step: 2, title: 'forTailors.steps.step2', desc: 'forTailors.steps.step2Desc' },
    { step: 3, title: 'forTailors.steps.step3', desc: 'forTailors.steps.step3Desc' },
    { step: 4, title: 'forTailors.steps.step4', desc: 'forTailors.steps.step4Desc' },
  ]

  return (
    <section
      className="pb-24"
      aria-labelledby="for-tailors-title"
      role="region"
      aria-label="For Tailors - Join our platform"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="for-tailors-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('forTailors.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('forTailors.subtitle')}
            </p>
          </header>

          {/* Hero CTA */}
          <div className="card gradient-wash-indigo rounded-lg p-8 mb-16 text-center">
            <h3 className="font-heading text-2xl font-bold text-indigo mb-4">
              {t('forTailors.heroTitle')}
            </h3>
            <p className="text-ink-light/60 mb-6 max-w-xl mx-auto">
              {t('forTailors.heroDesc')}
            </p>
            <Link
              to="/contact"
              className="btn-primary inline-block text-lg px-8 py-3"
            >
              {t('forTailors.heroCta')}
            </Link>
          </div>

          {/* Benefits Grid */}
          <section className="mb-20" aria-labelledby="benefits-title">
            <h3 id="benefits-title" className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('forTailors.benefitsTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card gradient-wash-marigold rounded-lg p-6 hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-indigo/10 flex items-center justify-center text-3xl">
                    {benefit.icon}
                  </div>
                  <h4 className="font-heading text-lg font-bold text-indigo mb-2 text-center">
                    {t(benefit.title)}
                  </h4>
                  <p className="text-ink-light/60 text-center">
                    {t(benefit.description)}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Features Section */}
          <section className="mb-20" aria-labelledby="features-title">
            <h3 id="features-title" className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('forTailors.featuresTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card gradient-wash-fuchsia rounded-lg p-6"
                >
                  <h4 className="font-heading text-lg font-bold text-indigo mb-3">
                    {t(feature.title)}
                  </h4>
                  <p className="text-ink-light/60">
                    {t(feature.description)}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* How it Works */}
          <section className="mb-20 card gradient-wash-indigo rounded-lg p-8">
            <h3 className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('forTailors.howItWorks')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo/10 flex items-center justify-center font-heading text-2xl font-bold text-indigo">
                    {step.step}
                  </div>
                  <h4 className="font-body font-semibold text-indigo mb-2">
                    {t(step.title)}
                  </h4>
                  <p className="text-ink-light/60 text-sm">
                    {t(step.desc)}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Testimonial / Trust Signal */}
          <section className="mb-20 card gradient-wash-marigold rounded-lg p-8">
            <div className="max-w-3xl mx-auto text-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="mx-auto mb-4 text-coral/50" aria-hidden="true">
                <path d="M8 12c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3M19 12c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3M3 12c0-1.7 1.3-3 3-3s3 1.3 3 3-1.3 3-3 3" />
              </svg>
              <blockquote className="text-ink-light/80 italic text-lg mb-4">
                "{t('forTailors.testimonial')}"
              </blockquote>
              <cite className="text-ink-light/60 text-sm font-body">
                {t('forTailors.testimonialAuthor')}
              </cite>
            </div>
          </section>

          {/* Final CTA */}
          <div className="text-center card gradient-wash-fuchsia rounded-lg p-8">
            <h3 className="font-heading text-xl font-bold text-indigo mb-4">
              {t('forTailors.finalCtaTitle')}
            </h3>
            <p className="text-ink-light/60 mb-6 max-w-xl mx-auto">
              {t('forTailors.finalCtaDesc')}
            </p>
            <Link
              to="/contact"
              className="btn-primary inline-block"
            >
              {t('forTailors.finalCtaButton')}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}