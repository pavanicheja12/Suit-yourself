import { useLanguage } from '../context/LanguageContext'
import { motion } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    name: 'Priya Sharma',
    location: 'Narasaraopet',
    outfit: 'Anarkali for sister\'s wedding',
    text: 'Found Lakshmi Tailors through the app. The fabric suggestions were spot-on for my budget, and the fit was perfect. The saree reuse feature helped me turn my mom\'s old silk saree into something I actually wear.',
    rating: 5,
    avatar: '👩',
  },
  {
    id: 2,
    name: 'Anjali Reddy',
    location: 'Guntur',
    outfit: 'Kurti set for office',
    text: 'Booking was so easy — picked a slot, tailor came home for measurements, paid via UPI. Got updates at every stage: Cutting → Stitching → Ready. No more chasing tailors for status!',
    rating: 5,
    avatar: '👩',
  },
  {
    id: 3,
    name: 'Kavya N.',
    location: 'Tenali',
    outfit: 'Lehenga for engagement',
    text: 'The saree reuse is brilliant. Uploaded a photo of my grandmother\'s pattu saree, saw 6 style options in its exact colors, matched with a tailor who specializes in lehengas. Saved ₹15,000 vs buying new.',
    rating: 5,
    avatar: '👩',
  },
  {
    id: 4,
    name: 'Sridevi M.',
    location: 'Mangalagiri',
    outfit: 'Mangalagiri cotton kurtis',
    text: 'As a tailor, this app changed my business. I get booked slots, clear requirements, and payments on time. The calendar view helps me plan my week. No more empty slots or last-minute rushes.',
    rating: 5,
    avatar: '🧵',
  },
]

export function Testimonials() {
  const { t } = useLanguage()

  return (
    <section className="section gradient-wash-teal" aria-labelledby="testimonials-title">
      <div className="container-main">
        <header className="text-center max-w-2xl mx-auto mb-16">
          <h2 id="testimonials-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-ink-light text-lg">
            Real people. Real fits. Real stories.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.article
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="card flex flex-col h-full"
            >
              <div className="flex items-center gap-2 mb-3">
                <span className="text-2xl" aria-hidden="true">{testimonial.avatar}</span>
                <div>
                  <p className="font-medium text-ink text-sm">{testimonial.name}</p>
                  <p className="text-xs text-ink-light">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-1 mb-3" aria-label={`${testimonial.rating} out of 5 stars`}>
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg
                    key={star}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={star <= testimonial.rating ? '#FFB703' : 'none'}
                    stroke="#FFB703"
                    strokeWidth="2"
                    className="text-marigold"
                    aria-hidden="true"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              <p className="text-ink-light text-sm leading-relaxed flex-1 mb-4">
                "{testimonial.text}"
              </p>

              <div className="pt-3 border-t border-ink/10">
                <span className="badge bg-indigo/10 text-indigo text-xs">
                  {testimonial.outfit}
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}