import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

interface SareeStyle {
  id: string
  name: string
  description: string
  fabricRequired: string
  difficulty: 'Easy' | 'Medium' | 'Hard'
  imageUrl: string
}

interface SareeColor {
  id: string
  name: string
  hex: string
}

export default function SareeReuse() {
  const { t } = useLanguage()

  // Saree styles that can be created
  const styles: SareeStyle[] = [
    {
      id: 'kurti',
      name: 'sareeReuse.styles.kurti.name',
      description: 'sareeReuse.styles.kurti.description',
      fabricRequired: '4-5 meters',
      difficulty: 'Easy',
      imageUrl: '/placeholder-style-kurti.jpg',
    },
    {
      id: 'anarkali',
      name: 'sareeReuse.styles.anarkali.name',
      description: 'sareeReuse.styles.anarkali.description',
      fabricRequired: '5-6 meters',
      difficulty: 'Medium',
      imageUrl: '/placeholder-style-anarkali.jpg',
    },
    {
      id: 'lehenga',
      name: 'sareeReuse.styles.lehenga.name',
      description: 'sareeReuse.styles.lehenga.description',
      fabricRequired: '5-6 meters',
      difficulty: 'Medium',
      imageUrl: '/placeholder-style-lehenga.jpg',
    },
    {
      id: 'coord',
      name: 'sareeReuse.styles.coord.name',
      description: 'sareeReuse.styles.coord.description',
      fabricRequired: '4-5 meters',
      difficulty: 'Easy',
      imageUrl: '/placeholder-style-coord.jpg',
    },
    {
      id: 'dress',
      name: 'sareeReuse.styles.dress.name',
      description: 'sareeReuse.styles.dress.description',
      fabricRequired: '4-5 meters',
      difficulty: 'Medium',
      imageUrl: '/placeholder-style-dress.jpg',
    },
    {
      id: 'jacket',
      name: 'sareeReuse.styles.jacket.name',
      description: 'sareeReuse.styles.jacket.description',
      fabricRequired: '3-4 meters',
      difficulty: 'Hard',
      imageUrl: '/placeholder-style-jacket.jpg',
    },
  ]

  // Common saree colors for palette selection
  const sareeColors: SareeColor[] = [
    { id: 'maroon', name: 'sareeColors.maroon', hex: '#8B0000' },
    { id: 'mustard', name: 'sareeColors.mustard', hex: '#FF8C00' },
    { id: 'teal', name: 'sareeColors.teal', hex: '#008080' },
    { id: 'pink', name: 'sareeColors.pink', hex: '#FF69B4' },
    { id: 'gold', name: 'sareeColors.gold', hex: '#FFD700' },
    { id: 'brown', name: 'sareeColors.brown', hex: '#8B4513' },
    { id: 'indigo', name: 'sareeColors.indigo', hex: '#4B0082' },
    { id: 'crimson', name: 'sareeColors.crimson', hex: '#DC143C' },
    { id: 'green', name: 'sareeColors.green', hex: '#2E8B57' },
    { id: 'navy', name: 'sareeColors.navy', hex: '#000080' },
    { id: 'purple', name: 'sareeColors.purple', hex: '#800080' },
    { id: 'orange', name: 'sareeColors.orange', hex: '#FF4500' },
  ]

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-emerald/20 text-emerald'
      case 'Medium': return 'bg-marigold/20 text-marigold'
      case 'Hard': return 'bg-coral/20 text-coral'
      default: return 'bg-ink-light/20 text-ink-light'
    }
  }

  return (
    <section
      className="pb-24"
      aria-labelledby="saree-reuse-title"
      role="region"
      aria-label="Saree Reuse - Transform your sarees into new outfits"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="saree-reuse-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('sareeReuse.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('sareeReuse.subtitle')}
            </p>
          </header>

          {/* How it Works - Step by Step */}
          <section className="mb-20" aria-labelledby="saree-steps-title">
            <h3 id="saree-steps-title" className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('sareeReuse.howItWorks')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {[
                { step: 1, icon: '📸', title: 'sareeReuse.steps.step1', desc: 'sareeReuse.steps.step1Desc' },
                { step: 2, icon: '🎨', title: 'sareeReuse.steps.step2', desc: 'sareeReuse.steps.step2Desc' },
                { step: 3, icon: '✂️', title: 'sareeReuse.steps.step3', desc: 'sareeReuse.steps.step3Desc' },
                { step: 4, icon: '🧵', title: 'sareeReuse.steps.step4', desc: 'sareeReuse.steps.step4Desc' },
                { step: 5, icon: '📦', title: 'sareeReuse.steps.step5', desc: 'sareeReuse.steps.step5Desc' },
              ].map((step, index) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card gradient-wash-indigo rounded-lg p-6 text-center"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-indigo/10 flex items-center justify-center text-3xl">
                    {step.icon}
                  </div>
                  <div className="font-heading text-lg font-bold text-indigo mb-1">
                    {t('common.step')} {step.step}
                  </div>
                  <h4 className="font-body font-semibold text-ink mb-2">
                    {t(step.title)}
                  </h4>
                  <p className="text-ink-light/60 text-sm">
                    {t(step.desc)}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Color Palette Selector */}
          <section className="mb-20 card gradient-wash-marigold rounded-lg p-8">
            <h3 className="font-heading text-2xl font-bold text-indigo mb-6 text-center">
              {t('sareeReuse.colorPalette')}
            </h3>
            <p className="text-ink-light/60 text-center mb-8 max-w-2xl mx-auto">
              {t('sareeReuse.colorPaletteDesc')}
            </p>
            <div className="flex flex-wrap gap-3 justify-center" role="group" aria-label="Saree color palette">
              {sareeColors.map((color) => (
                <button
                  key={color.id}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-ink/10 transition-all duration-200 hover:scale-110 hover:border-indigo/50 focus:outline-none focus:ring-2 focus:ring-indigo focus:ring-offset-2 focus:ring-offset-cream dark:focus:ring-offset-indigo"
                  style={{ backgroundColor: color.hex }}
                  aria-label={t(color.name)}
                  title={t(color.name)}
                />
              ))}
            </div>
          </section>

          {/* Styles Grid */}
          <section className="mb-20" aria-labelledby="saree-styles-title">
            <h3 id="saree-styles-title" className="font-heading text-2xl font-bold text-indigo mb-8">
              {t('sareeReuse.stylesTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {styles.map((style, index) => (
                <motion.div
                  key={style.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card gradient-wash-fuchsia rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
                >
                  <div className="relative h-48 bg-gradient-to-br from-coral/20 to-fuchsia/20">
                    <img
                      src={style.imageUrl}
                      alt={t(style.name)}
                      className="h-full w-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getDifficultyColor(style.difficulty)}`}>
                        {style.difficulty}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h4 className="font-heading text-lg font-bold text-indigo mb-2">
                      {t(style.name)}
                    </h4>
                    <p className="text-ink-light/60 text-sm mb-4 leading-relaxed">
                      {t(style.description)}
                    </p>
                    <div className="flex items-center gap-4 text-sm text-ink-light/60 mb-4">
                      <span className="flex items-center gap-1">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                        </svg>
                        {style.fabricRequired}
                      </span>
                    </div>
                    <button className="btn-secondary w-full text-sm">
                      {t('sareeReuse.viewDetails')}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Memory Keeping Feature */}
          <section className="mb-20 card gradient-wash-indigo rounded-lg p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-heading text-2xl font-bold text-indigo mb-4">
                  {t('sareeReuse.keepMemoryTitle')}
                </h3>
                <p className="text-ink-light/60 mb-4">
                  {t('sareeReuse.keepMemoryDesc')}
                </p>
                <ul className="space-y-2 text-ink-light/60">
                  <li className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-coral" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t('sareeReuse.memoryFeature1')}
                  </li>
                  <li className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-coral" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t('sareeReuse.memoryFeature2')}
                  </li>
                  <li className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-coral" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    {t('sareeReuse.memoryFeature3')}
                  </li>
                </ul>
              </div>
              <div className="relative h-64 bg-gradient-to-br from-indigo/10 to-coral/10 rounded-lg flex items-center justify-center">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo/30" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
            </div>
          </section>

          {/* CTA to Find Tailors */}
          <div className="text-center card gradient-wash-marigold rounded-lg p-8">
            <h3 className="font-heading text-xl font-bold text-indigo mb-4">
              {t('sareeReuse.ctaTitle')}
            </h3>
            <p className="text-ink-light/60 mb-6 max-w-xl mx-auto">
              {t('sareeReuse.ctaDesc')}
            </p>
            <a
              href="/find-tailors"
              className="btn-primary inline-block"
            >
              {t('sareeReuse.ctaButton')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}