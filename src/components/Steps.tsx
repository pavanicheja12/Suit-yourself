import { useLanguage } from '../context/LanguageContext'

const steps = [
  { key: 'measure', icon: 'tape' },
  { key: 'choose', icon: 'fabric' },
  { key: 'wear', icon: 'shirt' },
]

const icons = {
  tape: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M5 5h14v14H5z" />
      <path d="M5 10h14" />
      <path d="M10 5v14" />
      <path d="M12 3v2M12 19v2M3 12h2M19 12h2" />
    </svg>
  ),
  fabric: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      <path d="M15 9v6l4-3" />
      <path d="M15 9l-4 3v-6" />
    </svg>
  ),
  shirt: (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M20.38 3.46 16 2a4 4 0 0 0-8 0L3.62 3.46a2 2 0 0 0-.74 1.47l-1.6 9.6a2 2 0 0 0 .73 1.47L6 20.6V22h12v-1.4l2.38-1.46a2 2 0 0 0 .73-1.47l-1.6-9.6a2 2 0 0 0-.74-1.47z" />
      <path d="M8 12h8" />
      <path d="M12 10v8" />
    </svg>
  ),
}

export function Steps() {
  const { t } = useLanguage()

  return (
    <section className="section bg-cream dark:bg-indigo" aria-labelledby="steps-title">
      <div className="container-main">
        <header className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="steps-title" className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-indigo mb-4 animate-fade-in">
            {t('steps.title')}
          </h2>
          <p className="text-ink-light text-lg animate-slide-up" style={{ animationDelay: '100ms' }}>
            Simple, transparent, and tailored to you.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <article
              key={step.key}
              className="card text-center group relative overflow-hidden"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Color accent bar */}
              <div
                className="absolute top-0 left-0 right-0 h-1.5 transform transition-transform duration-300 group-hover:scale-x-100 origin-left"
                style={{
                  background: index === 0 ? 'linear-gradient(90deg, #FF6B5A, #FFB703)' :
                    index === 1 ? 'linear-gradient(90deg, #14B8A6, #2B2A6B)' :
                      'linear-gradient(90deg, #D6336C, #FF6B5A)',
                  transformOrigin: 'left',
                  transform: 'scaleX(0.15)',
                }}
                aria-hidden="true"
              />

              {/* Icon */}
              <div className="relative z-10 mb-6 flex justify-center">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-soft group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: index === 0 ? 'linear-gradient(135deg, #FF6B5A, #FFB703)' :
                      index === 1 ? 'linear-gradient(135deg, #14B8A6, #2B2A6B)' :
                        'linear-gradient(135deg, #D6336C, #FF6B5A)',
                  }}
                  aria-hidden="true"
                >
                  {icons[step.icon as keyof typeof icons]}
                </div>
              </div>

              {/* Step Number */}
              <div className="mb-4">
                <span className="font-heading text-5xl font-bold text-ink/10 dark:text-cream/10">
                  0{index + 1}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl font-semibold text-ink mb-3">
                {t(`steps.${step.key}`)}
              </h3>

              {/* Description */}
              <p className="text-ink-light leading-relaxed">
                {t(`steps.${step.key}Desc`)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}