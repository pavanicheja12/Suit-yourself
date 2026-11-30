import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const tailors = [
  {
    id: 1,
    name: 'Lakshmi Tailors',
    owner: 'Lakshmi Devi',
    area: 'Narasaraopet',
    specialty: 'Blouses, Kurtis, Anarkalis',
    startingPrice: 350,
    rating: 4.9,
    reviewCount: 127,
    nextSlot: 'Tomorrow 10:00 AM',
    image: '👗',
    verified: true,
  },
  {
    id: 2,
    name: 'Rajesh Boutique',
    owner: 'Rajesh Kumar',
    area: 'Guntur',
    specialty: 'Lehengas, Saree Draping, Co-ords',
    startingPrice: 800,
    rating: 4.8,
    reviewCount: 89,
    nextSlot: 'Today 2:00 PM',
    image: '🌟',
    verified: true,
  },
  {
    id: 3,
    name: 'Meena\'s Stitching',
    owner: 'Meena Reddy',
    area: 'Tenali',
    specialty: 'Kids Wear, Alterations, Uniforms',
    startingPrice: 200,
    rating: 4.7,
    reviewCount: 156,
    nextSlot: 'Tomorrow 11:00 AM',
    image: '🧵',
    verified: true,
  },
  {
    id: 4,
    name: 'Silk & Cotton Studio',
    owner: 'Venkat Rao',
    area: 'Mangalagiri',
    specialty: 'Silk Sarees, Mangalagiri Cotton, Dresses',
    startingPrice: 500,
    rating: 4.9,
    reviewCount: 73,
    nextSlot: 'In 2 days',
    image: '👘',
    verified: true,
  },
]

export function FeaturedTailors() {
  const { t } = useLanguage()

  return (
    <section className="section gradient-wash-coral" aria-labelledby="tailors-title">
      <div className="container-main">
        <header className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 id="tailors-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo">
              {t('tailors.title')}
            </h2>
            <p className="text-ink-light mt-1">
              Trusted tailors with verified reviews and real availability.
            </p>
          </div>
          <Link
            to="/find-tailors"
            className="btn-secondary self-start sm:self-end"
          >
            {t('tailors.viewAll')}
          </Link>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {tailors.map((tailor) => (
            <article
              key={tailor.id}
              className="card group relative overflow-hidden"
            >
              {/* Image placeholder */}
              <div className="relative aspect-square mb-4 rounded-xl overflow-hidden bg-gradient-to-br from-indigo/10 to-coral/10 dark:from-indigo/30 dark:to-coral/30">
                <span className="absolute inset-0 flex items-center justify-center text-6xl" aria-hidden="true">
                  {tailor.image}
                </span>
                {tailor.verified && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 bg-white/95 dark:bg-indigo/90 backdrop-blur rounded-full shadow-soft">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-coral" aria-hidden="true">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                    <span className="text-xs font-medium text-indigo">{t('common.verified')}</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="space-y-3">
                <h3 className="font-heading text-lg font-semibold text-ink group-hover:text-indigo transition-colors">
                  {tailor.name}
                </h3>
                <p className="text-sm text-ink-light">{tailor.owner} • {tailor.area}</p>

                <div className="flex items-center gap-2 text-sm text-ink-light">
                  <span className="badge bg-teal/10 text-teal">
                    {tailor.specialty.split(',')[0]}
                  </span>
                  <span className="text-ink/30">•</span>
                  <span className="font-medium text-ink">{t('common.rupee')}{tailor.startingPrice}+</span>
                </div>

                <div className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 text-marigold" aria-label={`${tailor.rating} out of 5 stars`}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="font-medium text-ink">{tailor.rating}</span>
                    <span className="text-ink-light">({tailor.reviewCount})</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-ink-light pt-2 border-t border-ink/10">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  <span>{t('tailors.nextSlot')}: </span>
                  <span className="font-medium text-indigo">{tailor.nextSlot}</span>
                </div>

                <Link
                  to={`/tailor/${tailor.id}`}
                  className="btn-primary w-full justify-center mt-2 group-hover:bg-indigo-light transition-colors"
                >
                  {t('tailors.book')}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}