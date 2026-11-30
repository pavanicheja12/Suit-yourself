import { useLanguage } from '../context/LanguageContext'

export default function BookingConfirmation() {
  const { t } = useLanguage()

  return (
    <section
      className="pb-24"
      aria-labelledby="booking-confirmation-title"
      role="region"
      aria-label="Booking confirmation"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-24">
            <h2 id="booking-confirmation-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-6">
              {t('bookingConfirmation.title')}
            </h2>

            {/* Confirmed details */}
            <div className="card gradient-wash-indigo rounded-lg p-6 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                <div>
                  <h3 className="font-body text-lg font-semibold text-indigo mb-3">
                    {t('bookingConfirmation.tailorSelected')}
                  </h3>
                  <p className="text-ink-light mb-2">Lakshmi Tailors</p>
                  <p className="text-ink-light/60 text-sm">Narasaraopet • Silk and cotton</p>
                  <p className="text-ink-light/60 text-sm">Starting at ₹350</p>
                </div>
                <img
                  src="/placeholder-tailor-1.jpg"
                  alt="Lakshmi Tailors"
                  className="rounded-lg h-40 w-full object-cover"
                />
              </div>

              {/* Confirmed details */}
              <div>
                <h4 className="font-body text-sm font-medium text-indigo mb-4">
                  {t('bookingConfirmation.confirmedDetails')}
                </h4>
                <form className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="font-body text-ink mb-1 block">
                      {t('bookingConfirmation.garmentType')}
                    </label>
                    <select
                      className="w-full rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors"
                    >
                      <option value="kurti">{t('outfit.kurti')}</option>
                      <option value="anarkali">{t('outfit.anarkali')}</option>
                      <option value="lehenga">{t('outfit.lehenga')}</option>
                      <option value="saree-blouse">{t('outfit.sareeBlouse')}</option>
                      <option value="co-ord">{t('outfit.coOrd')}</option>
                    </select>
                  </div>
                  <div>
                    <label className="font-body text-ink mb-1 block">
                      {t('bookingConfirmation.fabricColor')}
                    </label>
                    <select
                      className="w-full rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors"
                    >
                      <option value="maroon">{t('sareeColors.maroon')}</option>
                      <option value="mustard">{t('sareeColors.mustard')}</option>
                      <option value="teal">{t('sareeColors.teal')}</option>
                      <option value="pink">{t('sareeColors.pink')}</option>
                      <option value="gold">{t('sareeColors.gold')}</option>
                    </select>
                  </div>
                </form>
              </div>
            </div>
          </header>

          {/* Confirmation button */}
          <div className="text-center mb-16">
            <button
              className="btn-primary text-2xl sm:text-3xl py-4 w-full sm:w-auto font-bold"
              onClick={() => window.location.href = `/order-tracking/1`}
            >
              {t('bookingConfirmation.confirm')}
            </button>
          </div>

          {/* Optional: Skip to search */}
          <p className="text-ink-light/60 text-center mt-8">
            {t('bookingConfirmation.alreadySearching')}
            <a
              href="/find-tailors"
              className="text-ink-light/60 hover:text-indigo transition-colors underline"
            >
              {t('common.findOtherTailors')}
            </a>
          </p>
        </div>
      </div>
    </section>
  )
}