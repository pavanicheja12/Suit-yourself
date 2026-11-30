import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  imageUrl: string
}

interface Value {
  id: string
  icon: string
  title: string
  description: string
}

export default function About() {
  const { t } = useLanguage()

  const values: Value[] = [
    { id: 'trust', icon: '🤝', title: 'about.values.trust.title', description: 'about.values.trust.description' },
    { id: 'quality', icon: '✨', title: 'about.values.quality.title', description: 'about.values.quality.description' },
    { id: 'community', icon: '👥', title: 'about.values.community.title', description: 'about.values.community.description' },
    { id: 'heritage', icon: '🏛️', title: 'about.values.heritage.title', description: 'about.values.heritage.description' },
    { id: 'innovation', icon: '💡', title: 'about.values.innovation.title', description: 'about.values.innovation.description' },
    { id: 'sustainability', icon: '🌱', title: 'about.values.sustainability.title', description: 'about.values.sustainability.description' },
  ]

  const team: TeamMember[] = [
    { id: '1', name: 'about.team.priya.name', role: 'about.team.priya.role', bio: 'about.team.priya.bio', imageUrl: '/placeholder-team-1.jpg' },
    { id: '2', name: 'about.team.arjun.name', role: 'about.team.arjun.role', bio: 'about.team.arjun.bio', imageUrl: '/placeholder-team-2.jpg' },
    { id: '3', name: 'about.team.lakshmi.name', role: 'about.team.lakshmi.role', bio: 'about.team.lakshmi.bio', imageUrl: '/placeholder-team-3.jpg' },
    { id: '4', name: 'about.team.raj.name', role: 'about.team.raj.role', bio: 'about.team.raj.bio', imageUrl: '/placeholder-team-4.jpg' },
  ]

  const milestones = [
    { year: '2023', title: 'about.milestones.founded.title', desc: 'about.milestones.founded.desc' },
    { year: '2024', title: 'about.milestones.launch.title', desc: 'about.milestones.launch.desc' },
    { year: '2024', title: 'about.milestones.expansion.title', desc: 'about.milestones.expansion.desc' },
    { year: '2025', title: 'about.milestones.future.title', desc: 'about.milestones.future.desc' },
  ]

  return (
    <section
      className="pb-24"
      aria-labelledby="about-title"
      role="region"
      aria-label="About Suit Yourself"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="about-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('about.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('about.subtitle')}
            </p>
          </header>

          {/* Mission Statement */}
          <section className="mb-20 card gradient-wash-indigo rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-heading text-2xl font-bold text-indigo mb-4">
                  {t('about.missionTitle')}
                </h3>
                <p className="text-ink-light/70 text-lg leading-relaxed mb-4">
                  {t('about.missionDesc1')}
                </p>
                <p className="text-ink-light/70 text-lg leading-relaxed">
                  {t('about.missionDesc2')}
                </p>
              </div>
              <div className="relative h-64 bg-gradient-to-br from-coral/20 to-fuchsia/20 rounded-lg flex items-center justify-center">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo/30" aria-hidden="true">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                  <path d="M15 9v2a4 4 0 0 0 4 4M15 9v6M15 9h6" />
                </svg>
              </div>
            </div>
          </section>

          {/* Our Values */}
          <section className="mb-20" aria-labelledby="values-title">
            <h3 id="values-title" className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('about.valuesTitle')}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card gradient-wash-marigold rounded-lg p-6 text-center hover:scale-[1.02] transition-transform duration-300"
                >
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-indigo/10 flex items-center justify-center text-3xl">
                    {value.icon}
                  </div>
                  <h4 className="font-heading text-lg font-bold text-indigo mb-2">
                    {t(value.title)}
                  </h4>
                  <p className="text-ink-light/60">
                    {t(value.description)}
                  </p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Milestones Timeline */}
          <section className="mb-20" aria-labelledby="milestones-title">
            <h3 id="milestones-title" className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('about.milestonesTitle')}
            </h3>
            <div className="relative">
              <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-indigo/20 hidden lg:block" aria-hidden="true" />
              <div className="space-y-8">
                {milestones.map((milestone, index) => (
                  <motion.div
                    key={milestone.year}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15, duration: 0.5 }}
                    className="relative lg:pl-20"
                  >
                    <div className="absolute left-0 top-2 w-16 h-16 lg:w-16 lg:h-16 rounded-full bg-indigo flex items-center justify-center font-heading font-bold text-cream text-xl">
                      {milestone.year}
                    </div>
                    <div className="card gradient-wash-fuchsia rounded-lg p-6 ml-4 lg:ml-0">
                      <h4 className="font-body font-semibold text-indigo mb-2">
                        {t(milestone.title)}
                      </h4>
                      <p className="text-ink-light/60">
                        {t(milestone.desc)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Team Section */}
          <section className="mb-20" aria-labelledby="team-title">
            <h3 id="team-title" className="font-heading text-2xl font-bold text-indigo mb-8 text-center">
              {t('about.teamTitle')}
            </h3>
            <p className="text-ink-light/60 text-center mb-12 max-w-2xl mx-auto">
              {t('about.teamDesc')}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card gradient-wash-indigo rounded-lg overflow-hidden"
                >
                  <div className="relative h-48 bg-gradient-to-br from-marigold/20 to-coral/20">
                    <img
                      src={member.imageUrl}
                      alt={t(member.name)}
                      className="h-full w-full object-cover opacity-80"
                    />
                  </div>
                  <div className="p-5 text-center">
                    <h4 className="font-heading text-lg font-bold text-indigo mb-1">
                      {t(member.name)}
                    </h4>
                    <p className="text-coral text-sm font-medium mb-3">
                      {t(member.role)}
                    </p>
                    <p className="text-ink-light/60 text-sm">
                      {t(member.bio)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Local Roots */}
          <section className="card gradient-wash-marigold rounded-lg p-8 md:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div className="relative h-64 bg-gradient-to-br from-indigo/10 to-coral/10 rounded-lg flex items-center justify-center">
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo/30" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold text-indigo mb-4">
                  {t('about.localTitle')}
                </h3>
                <p className="text-ink-light/70 mb-4">
                  {t('about.localDesc1')}
                </p>
                <p className="text-ink-light/70 mb-4">
                  {t('about.localDesc2')}
                </p>
                <p className="text-ink-light/70">
                  {t('about.localDesc3')}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>
  )
}