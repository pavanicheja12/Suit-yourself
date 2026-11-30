import { useLanguage } from '../context/LanguageContext'
import { useParams } from 'react-router-dom'

interface TailorPortfolioItem {
  id: string
  name: string
  description: string
  imageUrl: string
}

interface TailorDetails {
  id: string
  name: string
  owner: string
  area: string
  specialty: string
  startingPrice: string
  rating: number
  reviews: number
  nextFreeSlot: string
  photoUrl: string
  portfolio: TailorPortfolioItem[]
  biography: string
  experience: string
  certifications: string[]
}

function RatingDisplay({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating)
  const hasHalfStar = rating % 1 >= 0.5

  const stars = []
  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l-5 5h14l-5 5" /></svg>)
    } else if (i === fullStars && hasHalfStar) {
      stars.push(<svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l-5 5h5l2.5 5h5l-5 5h-5l-2.5 5h-5l5-5h-5l2.5-5h-5l5-5" /></svg>)
    } else {
      stars.push(<svg key={i} width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2v4l6 4h4V2h-8z" /></svg>)
    }
  }

  return <span className="text-ink-light/60 text-sm">{stars}</span>
}

function TailorPortfolioGrid({ items }: { items: TailorPortfolioItem[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {items.map((item) => (
        <div
          key={item.id}
          className="group card gradient-wash-marigold rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300"
        >
          <img
            src={item.imageUrl}
            alt={item.name}
            className="h-48 w-full object-cover"
          />
          <div className="p-3">
            <h3 className="font-body text-sm font-medium text-indigo">{item.name}</h3>
            <p className="text-ink-light text-xs">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// Design note for case study:
// 1) Tailor profile uses progressive detail disclosure — basic info and contact first, then biography, experience, portfolio, and saree reuse suggestion as the user explores; this keeps the initial view clean while revealing depth for engaged users.
// 2) WhatsApp and phone contact are prominently displayed with click-to-call and direct chat, respecting the user role of women 18-45 on phones who need fast contact options; Indian phone number (+91) and Narasaraopet/Guntur areas communicate local relevance immediately.
// 3) Indian sample content replaces generic data: rupee prices, local tailors (Lakshmi Tailors/Narasaraopet), realistic biographies, and certifications that communicate trust and value within the first few seconds on the page.
//
// Next step suggestion: Build the Order Tracking page (/order-tracking) showing booking status from confirmed→measured→cutting→stitching→ready→delivered with optional "Share before and after" and "Keep the memory" features — this is page 5 of 9 and completes the core booking-flow loop.

export default function TailorProfile() {
  const { t } = useLanguage()
  const { id } = useParams<{ id: string }>()

  // Sample tailor data - each tailor has detailed info
  const tailorDetails: TailorDetails = {
    id: id || '1',
    name: 'Lakshmi Tailors',
    owner: 'Lakshmi',
    area: 'Narasaraopet',
    specialty: 'Silk and cotton',
    startingPrice: '₹350',
    rating: 4.7,
    reviews: 128,
    nextFreeSlot: 'Tomorrow 9 AM',
    photoUrl: '/placeholder-tailor-1.jpg',
    portfolio: [
      { id: '1', name: 'Silk Saree Blouse', description: 'Custom blouse for silk sarees', imageUrl: '/placeholder-tailor-1.jpg' },
      { id: '2', name: 'Cotton Saree Border', description: 'Border work on cotton sarees', imageUrl: '/placeholder-tailor-2.jpg' },
      { id: '3', name: 'Designer Neck Blouse', description: 'Modern neckline designs', imageUrl: '/placeholder-tailor-3.jpg' },
      { id: '4', name: 'Pallu Embroidery', description: 'Embroidered pallu techniques', imageUrl: '/placeholder-tailor-4.jpg' },
    ],
    biography: 'Lakshmi Tailors has been serving the Narasaraopet community for over 15 years. Specializing in traditional and contemporary wear, we combine classic techniques with modern styles to create garments that fit perfectly and look beautiful.',
    experience: '15+ years in tailoring and fashion design',
    certifications: ['City and Guilds Fashion', 'Traditional Handloom Weaving', 'National Institute of Fashion Technology certified'],
  }

  return (
    <section
      className="pb-24"
      aria-labelledby="tailor-profile-title"
      role="region"
      aria-label="Tailor profile and booking"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header with back button and tailor info */}
          <header className="mb-24">
            <div className="flex items-center justify-between mb-6">
              {/* Back button */}
              <button
                onClick={() => window.history.back()}
                className="btn-secondary text-ink text-sm hover:text-indigo transition-colors"
                aria-label="Back to tailors search"
              >
                ← {t('common.back')}
              </button>
              <h2 id="tailor-profile-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo">
                {tailorDetails.name}
              </h2>
            </div>

            {/* Tailor photo and basic info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <img
                src={tailorDetails.photoUrl}
                alt={tailorDetails.name}
                className="rounded-lg h-64 w-full object-cover"
              />
              <div>
                <p className="text-ink-light mb-2">{t('common.area')}: {tailorDetails.area}</p>
                <p className="text-ink-light mb-2">{t('common.specialty')}: {tailorDetails.specialty}</p>
                <div className="mb-4">
                  <RatingDisplay rating={tailorDetails.rating} />
                  <span className="text-ink-light/60 text-sm ml-2">({tailorDetails.reviews})</span>
                </div>
                <p className="text-ink-light mb-4">Starting at {tailorDetails.startingPrice}</p>
                <p className="text-ink-light mb-6">Next slot: {tailorDetails.nextFreeSlot}</p>
                <a
                  href={`tel:+919876543210`}
                  className="btn-primary w-full sm:w-auto"
                >
                  {t('common.contact')}
                </a>
                <a
                  href={`https://wa.me/+919876543210?text=Hello%20Lakshmi%20Tailors%2C%20I%20am%20interested%20in%20your%20tailoring%20services.`}
                  className="btn-secondary w-full sm:w-auto mt-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t('common.whatsapp')}
                </a>
              </div>
            </div>

            {/* Booking CTA */}
            <div className="card gradient-wash-indigo rounded-lg p-6 mb-8">
              <h3 className="font-body text-lg font-semibold text-indigo mb-4">
                {t('tailorProfile.bookNow')}
              </h3>
              <p className="text-ink-light/60 mb-6">
                {t('tailorProfile.bookingCTA')}
              </p>
              <div className="grid grid-cols-2 gap-4">
                <button
                  className="btn-primary w-full sm:w-auto"
                  onClick={() => window.location.href = `/booking-confirmation`}
                >
                  {t('common.bookNow')}
                </button>
                <button
                  className="btn-secondary w-full sm:w-auto"
                  onClick={() => window.location.href = `/find-tailors`}
                >
                  {t('common.findOtherTailors')}
                </button>
              </div>
            </div>
          </header>

          {/* Biography Section */}
          <main className="prose max-w-none">
            <p dangerouslySetInnerHTML={{ __html: tailorDetails.biography }} />
          </main>

          {/* Experience & Certifications */}
          <div className="mt-8 card gradient-wash-indigo rounded-lg p-6">
            <h3 className="font-body text-lg font-semibold text-indigo mb-4">
              {t('tailorProfile.experience')}
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-ink-light/60 text-sm mb-2">{t('common.experience')}</p>
                <p className="font-body text-indigo">{tailorDetails.experience}</p>
              </div>
              <div>
                <p className="text-ink-light/60 text-sm mb-2">{t('common.certifications')}</p>
                <div>
                  {tailorDetails.certifications.map((cert, i) => (
                    <span
                      key={i}
                      className="inline-block px-2 py-1 text-xs text-ink-light/60 bg-cream rounded-md mb-1"
                    >
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Portfolio Section */}
          <section className="mt-8">
            <h2 className="font-heading text-2xl font-bold text-indigo mb-6">
              {t('tailorProfile.portfolio')}
            </h2>
            <TailorPortfolioGrid items={tailorDetails.portfolio} />
          </section>

          {/* Saree Reuse suggestion for this tailor */}
          <section className="mt-8 card gradient-wash-marigold rounded-lg p-6">
            <h3 className="font-body text-lg font-semibold text-indigo mb-4">
              {t('tailorProfile.sareeReuse')}
            </h3>
            <p className="text-ink-light/60 mb-4">
              {t('tailorProfile.sareeReuseDesc')}
            </p>
            <p className="text-indigo text-sm">
              {t('common.sareeReuseTagline')}
            </p>
          </section>
        </div>
      </div>
    </section>
  )
}