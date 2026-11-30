import { useLanguage } from '../context/LanguageContext'
import { useState } from 'react'
import { motion } from 'framer-motion'

interface FormData {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  subject?: string
  message?: string
}

export default function Contact() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    if (!formData.name.trim()) newErrors.name = t('contact.errors.name')
    if (!formData.email.trim()) newErrors.email = t('contact.errors.email')
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = t('contact.errors.emailInvalid')
    if (!formData.phone.trim()) newErrors.phone = t('contact.errors.phone')
    else if (!/^\+?[0-9\s\-]{10,}$/.test(formData.phone)) newErrors.phone = t('contact.errors.phoneInvalid')
    if (!formData.subject.trim()) newErrors.subject = t('contact.errors.subject')
    if (!formData.message.trim()) newErrors.message = t('contact.errors.message')
    else if (formData.message.trim().length < 20) newErrors.message = t('contact.errors.messageLength')
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500))

    // In a real app, you would send to your backend here
    // const response = await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) })

    setIsSubmitting(false)
    setSubmitStatus('success')
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [name]: undefined }))
    }
  }

  const contactInfo = [
    { icon: '📍', title: 'contact.info.address.title', desc: 'contact.info.address.desc', href: null },
    { icon: '📞', title: 'contact.info.phone.title', desc: 'contact.info.phone.desc', href: 'tel:+919876543210' },
    { icon: '✉️', title: 'contact.info.email.title', desc: 'contact.info.email.desc', href: 'mailto:hello@suityourself.in' },
    { icon: '💬', title: 'contact.info.whatsapp.title', desc: 'contact.info.whatsapp.desc', href: 'https://wa.me/919876543210' },
  ]

  const subjects = [
    { value: '', label: 'contact.form.subjectPlaceholder' },
    { value: 'general', label: 'contact.form.subjectGeneral' },
    { value: 'booking', label: 'contact.form.subjectBooking' },
    { value: 'tailor', label: 'contact.form.subjectTailor' },
    { value: 'saree', label: 'contact.form.subjectSaree' },
    { value: 'feedback', label: 'contact.form.subjectFeedback' },
    { value: 'other', label: 'contact.form.subjectOther' },
  ]

  return (
    <section
      className="pb-24"
      aria-labelledby="contact-title"
      role="region"
      aria-label="Contact us"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="contact-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('contact.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('contact.subtitle')}
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="card gradient-wash-indigo rounded-lg p-6">
                <h3 className="font-heading text-xl font-bold text-indigo mb-6">
                  {t('contact.infoTitle')}
                </h3>
                <div className="space-y-6">
                  {contactInfo.map((item, index) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-12 h-12 rounded-full bg-indigo/10 flex items-center justify-center text-2xl flex-shrink-0">
                        {item.icon}
                      </div>
                      <div>
                        <h4 className="font-body font-semibold text-indigo mb-1">
                          {t(item.title)}
                        </h4>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-ink-light/70 hover:text-indigo transition-colors"
                          >
                            {t(item.desc)}
                          </a>
                        ) : (
                          <p className="text-ink-light/70">
                            {t(item.desc)}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Business Hours */}
              <div className="card gradient-wash-marigold rounded-lg p-6">
                <h3 className="font-heading text-xl font-bold text-indigo mb-6">
                  {t('contact.hoursTitle')}
                </h3>
                <dl className="space-y-3">
                  {['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'].map((day) => (
                    <div key={day} className="flex justify-between">
                      <dt className="font-body text-ink">{t(`contact.hours.${day}`)}</dt>
                      <dd className="text-ink-light/70">{t(`contact.hours.${day}Hours`)}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Social Links */}
              <div className="card gradient-wash-fuchsia rounded-lg p-6">
                <h3 className="font-heading text-xl font-bold text-indigo mb-6">
                  {t('contact.socialTitle')}
                </h3>
                <div className="flex gap-4">
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo/20 transition-colors"
                    aria-label="WhatsApp"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a.006.006 0 0 1-.004-.002c-.186-.295-.944-.97-1.195-1.198a18.816 18.816 0 0 1-4.897-1.152.007.007 0 0 1-.004-.002 10.798 10.798 0 0 0 .196-.54 10.304 10.304 0 0 0-.36-2.589.007.007 0 0 1 .004-.002c.211-.138.47-.293.792-.436a13.29 13.29 0 0 1 1.37-.495.006.006 0 0 1 .005.002c.313.125.565.27.76.444.344.304.48.57.634.797.245.36.447.887.643 1.074.087.086.202.156.3.193.272.11.678.055 1.023-.118.38-.19.69-.422.89-.627.17-.17.297-.36.38-.53.094-.187.1-.346.077-.497-.026-.172-.168-.3-.363-.382a14.823 14.823 0 0 1-1.177-.483.006.006 0 0 1-.003-.005 9.531 9.531 0 0 0-.577-.997.007.007 0 0 1 .002-.004c.176-.264.326-.544.46-.84.158-.344.19-.718.077-1.022-.065-.176-.232-.307-.435-.37a4.702 4.702 0 0 0-.544-.135.006.006 0 0 1-.005-.003c-.276-.08-.532-.18-.74-.3-.33-.2-.54-.45-.71-.676-.28-.372-.298-.718-.135-.972.12-.18.317-.336.5-.456.173-.11.384-.19.62-.256.516-.143 1.072-.072 1.29.267.148.23.166.518.077.707-.047.107-.12.19-.217.257a15.49 15.49 0 0 1-.928.792.006.006 0 0 1-.003.004c-.23.104-.508.15-.72.15-.122 0-.244-.025-.346-.062z" />
                    </svg>
                  </a>
                  <a
                    href="mailto:hello@suityourself.in"
                    className="w-12 h-12 rounded-full bg-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo/20 transition-colors"
                    aria-label="Email"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-indigo/10 flex items-center justify-center text-indigo hover:bg-indigo/20 transition-colors"
                    aria-label="Instagram"
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="card gradient-wash-indigo rounded-lg p-6 md:p-8">
                <h3 className="font-heading text-xl font-bold text-indigo mb-6">
                  {t('contact.formTitle')}
                </h3>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mb-6 p-4 rounded-lg bg-emerald/10 border border-emerald/30"
                    role="alert"
                  >
                    <div className="flex items-center gap-3">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-emerald" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                      <p className="text-emerald font-medium">{t('contact.successMessage')}</p>
                    </div>
                  </motion.div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block font-body text-ink mb-1">
                        {t('contact.form.nameLabel')} <span className="text-coral">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full rounded-lg border bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors ${
                          errors.name ? 'border-coral focus:ring-coral' : 'border-ink-light/50'
                        }`}
                        aria-invalid={errors.name ? 'true' : 'false'}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        disabled={isSubmitting}
                      />
                      {errors.name && (
                        <p id="name-error" className="mt-1 text-sm text-coral" role="alert">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block font-body text-ink mb-1">
                        {t('contact.form.emailLabel')} <span className="text-coral">*</span>
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full rounded-lg border bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors ${
                          errors.email ? 'border-coral focus:ring-coral' : 'border-ink-light/50'
                        }`}
                        aria-invalid={errors.email ? 'true' : 'false'}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        disabled={isSubmitting}
                      />
                      {errors.email && (
                        <p id="email-error" className="mt-1 text-sm text-coral" role="alert">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block font-body text-ink mb-1">
                      {t('contact.form.phoneLabel')} <span className="text-coral">*</span>
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 98765 43210"
                      className={`w-full rounded-lg border bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors ${
                        errors.phone ? 'border-coral focus:ring-coral' : 'border-ink-light/50'
                      }`}
                      aria-invalid={errors.phone ? 'true' : 'false'}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      disabled={isSubmitting}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1 text-sm text-coral" role="alert">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="subject" className="block font-body text-ink mb-1">
                      {t('contact.form.subjectLabel')} <span className="text-coral">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full rounded-lg border bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors ${
                        errors.subject ? 'border-coral focus:ring-coral' : 'border-ink-light/50'
                      }`}
                      aria-invalid={errors.subject ? 'true' : 'false'}
                      aria-describedby={errors.subject ? 'subject-error' : undefined}
                      disabled={isSubmitting}
                    >
                      {subjects.map((s) => (
                        <option key={s.value} value={s.value}>
                          {t(s.label)}
                        </option>
                      ))}
                    </select>
                    {errors.subject && (
                      <p id="subject-error" className="mt-1 text-sm text-coral" role="alert">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-body text-ink mb-1">
                      {t('contact.form.messageLabel')} <span className="text-coral">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      className={`w-full rounded-lg border bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors resize-y ${
                        errors.message ? 'border-coral focus:ring-coral' : 'border-ink-light/50'
                      }`}
                      aria-invalid={errors.message ? 'true' : 'false'}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      disabled={isSubmitting}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1 text-sm text-coral" role="alert">{errors.message}</p>
                    )}
                    <p className="mt-1 text-xs text-ink-light/50">{t('contact.form.messageHint')}</p>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full sm:w-auto py-3 text-lg disabled:opacity-50"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
                  </button>
                </form>

                <p className="mt-4 text-xs text-ink-light/50 text-center">
                  {t('contact.form.privacyNote')}
                  <a href="/privacy" className="underline hover:text-indigo transition-colors">
                    {' ' + t('contact.form.privacyLink')}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}