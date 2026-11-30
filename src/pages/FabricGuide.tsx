import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

interface FabricType {
  id: string
  name: string
  description: string
  bestFor: string[]
  priceRange: string
  careInstructions: string
  imageUrl: string
}

export default function FabricGuide() {
  const { t } = useLanguage()

  // Sample fabric data with Indian context
  const fabrics: FabricType[] = [
    {
      id: 'cotton',
      name: 'fabric.cotton.name',
      description: 'fabric.cotton.description',
      bestFor: ['fabric.cotton.bestFor.daily', 'fabric.cotton.bestFor.summer', 'fabric.cotton.bestFor.kurti'],
      priceRange: '₹200-400/m',
      careInstructions: 'fabric.cotton.care',
      imageUrl: '/placeholder-fabric-cotton.jpg',
    },
    {
      id: 'silk',
      name: 'fabric.silk.name',
      description: 'fabric.silk.description',
      bestFor: ['fabric.silk.bestFor.bridal', 'fabric.silk.bestFor.festive', 'fabric.silk.bestFor.saree'],
      priceRange: '₹800-2500/m',
      careInstructions: 'fabric.silk.care',
      imageUrl: '/placeholder-fabric-silk.jpg',
    },
    {
      id: 'linen',
      name: 'fabric.linen.name',
      description: 'fabric.linen.description',
      bestFor: ['fabric.linen.bestFor.summer', 'fabric.linen.bestFor.casual', 'fabric.linen.bestFor.coord'],
      priceRange: '₹400-800/m',
      careInstructions: 'fabric.linen.care',
      imageUrl: '/placeholder-fabric-linen.jpg',
    },
    {
      id: 'chanderi',
      name: 'fabric.chanderi.name',
      description: 'fabric.chanderi.description',
      bestFor: ['fabric.chanderi.bestFor.saree', 'fabric.chanderi.bestFor.anarkali', 'fabric.chanderi.bestFor.dupatta'],
      priceRange: '₹600-1500/m',
      careInstructions: 'fabric.chanderi.care',
      imageUrl: '/placeholder-fabric-chanderi.jpg',
    },
    {
      id: 'georgette',
      name: 'fabric.georgette.name',
      description: 'fabric.georgette.description',
      bestFor: ['fabric.georgette.bestFor.flowy', 'fabric.georgette.bestFor.lehenga', 'fabric.georgette.bestFor.blouse'],
      priceRange: '₹300-700/m',
      careInstructions: 'fabric.georgette.care',
      imageUrl: '/placeholder-fabric-georgette.jpg',
    },
    {
      id: 'crepe',
      name: 'fabric.crepe.name',
      description: 'fabric.crepe.description',
      bestFor: ['fabric.crepe.bestFor.dress', 'fabric.crepe.bestFor.blouse', 'fabric.crepe.bestFor.formal'],
      priceRange: '₹400-900/m',
      careInstructions: 'fabric.crepe.care',
      imageUrl: '/placeholder-fabric-crepe.jpg',
    },
    {
      id: 'khaddar',
      name: 'fabric.khaddar.name',
      description: 'fabric.khaddar.description',
      bestFor: ['fabric.khaddar.bestFor.winter', 'fabric.khaddar.bestFor.kurti', 'fabric.khaddar.bestFor.daily'],
      priceRange: '₹250-500/m',
      careInstructions: 'fabric.khaddar.care',
      imageUrl: '/placeholder-fabric-khaddar.jpg',
    },
    {
      id: 'velvet',
      name: 'fabric.velvet.name',
      description: 'fabric.velvet.description',
      bestFor: ['fabric.velvet.bestFor.winter', 'fabric.velvet.bestFor.bridal', 'fabric.velvet.bestFor.jacket'],
      priceRange: '₹1000-3000/m',
      careInstructions: 'fabric.velvet.care',
      imageUrl: '/placeholder-fabric-velvet.jpg',
    },
  ]

  return (
    <section
      className="pb-24"
      aria-labelledby="fabric-guide-title"
      role="region"
      aria-label="Fabric guide and recommendations"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="fabric-guide-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('fabricGuide.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('fabricGuide.subtitle')}
            </p>
          </header>

          {/* Quick Filter Tags */}
          <div className="flex flex-wrap gap-2 mb-12" role="group" aria-label="Filter fabrics by use case">
            {['all', 'daily', 'summer', 'winter', 'bridal', 'festive', 'formal'].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  filter === 'all'
                    ? 'bg-indigo text-cream'
                    : 'bg-cream dark:bg-indigo/30 text-ink-light hover:bg-indigo/10 dark:hover:bg-indigo/20'
                }`}
                aria-pressed={filter === 'all'}
              >
                {t(`fabricGuide.filter.${filter}`)}
              </button>
            ))}
          </div>

          {/* Fabric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fabrics.map((fabric, index) => (
              <motion.div
                key={fabric.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card gradient-wash-marigold rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
              >
                <div className="relative h-48 bg-gradient-to-br from-marigold/20 to-coral/20">
                  <img
                    src={fabric.imageUrl}
                    alt={t(fabric.name)}
                    className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="font-heading text-2xl font-bold text-cream bg-indigo/80 px-4 py-2 rounded-lg">
                      {t(fabric.name)}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-ink-light/60 text-sm mb-4 leading-relaxed">
                    {t(fabric.description)}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4" role="list" aria-label="Best uses for this fabric">
                    {fabric.bestFor.map((use, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs text-indigo bg-indigo/10 rounded-full"
                        role="listitem"
                      >
                        {t(use)}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mb-4 pt-4 border-t border-cream/10">
                    <span className="font-body text-lg font-bold text-indigo">
                      {fabric.priceRange}
                    </span>
                    <span className="text-ink-light/60 text-sm">
                      {t('fabricGuide.perMeter')}
                    </span>
                  </div>

                  <details className="group">
                    <summary className="font-body text-sm font-medium text-indigo flex items-center gap-2 cursor-pointer">
                      {t('fabricGuide.careInstructions')}
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        className="transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </summary>
                    <div className="mt-2 p-3 bg-cream dark:bg-indigo/30 rounded-lg text-ink-light/60 text-sm animate-slide-down">
                      {t(fabric.careInstructions)}
                    </div>
                  </details>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fabric Selection Tips */}
          <section className="mt-20 card gradient-wash-fuchsia rounded-lg p-8">
            <h3 className="font-heading text-2xl font-bold text-indigo mb-6">
              {t('fabricGuide.tipsTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                'fabricGuide.tip1',
                'fabricGuide.tip2',
                'fabricGuide.tip3',
                'fabricGuide.tip4',
              ].map((tip, i) => (
                <div key={i} className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo/10 flex items-center justify-center text-indigo">
                    <span className="text-3xl font-bold">{i + 1}</span>
                  </div>
                  <p className="text-ink-light/60 text-sm">{t(tip)}</p>
                </div>
              ))}
            </div>
          </section>

          {/* CTA to Find Tailors */}
          <div className="mt-12 text-center card gradient-wash-indigo rounded-lg p-8">
            <h3 className="font-heading text-xl font-bold text-indigo mb-4">
              {t('fabricGuide.ctaTitle')}
            </h3>
            <p className="text-ink-light/60 mb-6 max-w-xl mx-auto">
              {t('fabricGuide.ctaDesc')}
            </p>
            <a
              href="/find-tailors"
              className="btn-primary inline-block"
            >
              {t('fabricGuide.ctaButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}