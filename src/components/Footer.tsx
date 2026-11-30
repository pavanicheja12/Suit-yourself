import { Link } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

export function Footer() {
  const { t } = useLanguage()

  const footerLinks = {
    quick: [
      { key: 'nav.home', href: '/' },
      { key: 'nav.find', href: '/find-tailors' },
      { key: 'nav.fabric', href: '/fabric-guide' },
      { key: 'nav.saree', href: '/saree-reuse' },
    ],
    support: [
      { key: 'footer.faq', href: '/faq' },
      { key: 'footer.privacy', href: '/privacy' },
      { key: 'footer.terms', href: '/terms' },
      { key: 'footer.contact', href: '/contact' },
    ],
  }

  return (
    <footer className="bg-indigo text-cream dark:bg-indigo/90" role="contentinfo">
      <div className="container-main py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link
              to="/"
              className="flex items-center gap-2 font-heading font-bold text-2xl lg:text-3xl focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-indigo rounded-lg px-2 py-1 mb-6 inline-flex"
              aria-label="Suit Yourself Home"
            >
              <svg
                width="40"
                height="40"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="text-coral"
              >
                <path
                  d="M16 2L6 8v16l10 6 10-6V8L16 2zm0 2.5L23.5 9.5 16 14.5 8.5 9.5 16 4.5z"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 14.5v11"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M10 20h12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="4 4"
                />
              </svg>
              <span>Suit Yourself</span>
            </Link>
            <p className="text-cream/70 text-base leading-relaxed mb-6 max-w-xs">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/70 hover:text-coral transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-indigo rounded-full p-2"
                aria-label="WhatsApp"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.454.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.625.712.227 1.36.194 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a.006.006 0 0 1-.004-.002c-.186-.295-.944-.97-1.195-1.198a18.816 18.816 0 0 1-4.897-1.152.007.007 0 0 1-.004-.002 10.798 10.798 0 0 0 .196-.54 10.304 10.304 0 0 0-.36-2.589.007.007 0 0 1 .004-.002c.211-.138.47-.293.792-.436a13.29 13.29 0 0 1 1.37-.495.006.006 0 0 1 .005.002c.313.125.565.27.76.444.344.304.48.57.634.797.245.36.447.887.643 1.074.087.086.202.156.3.193.272.11.678.055 1.023-.118.38-.19.69-.422.89-.627.17-.17.297-.36.38-.53.094-.187.1-.346.077-.497-.026-.172-.168-.3-.363-.382a14.823 14.823 0 0 1-1.177-.483.006.006 0 0 1-.003-.005 9.531 9.531 0 0 0-.577-.997.007.007 0 0 1 .002-.004c.176-.264.326-.544.46-.84.158-.344.19-.718.077-1.022-.065-.176-.232-.307-.435-.37a4.702 4.702 0 0 0-.544-.135.006.006 0 0 1-.005-.003c-.276-.08-.532-.18-.74-.3-.33-.2-.54-.45-.71-.676-.28-.372-.298-.718-.135-.972.12-.18.317-.336.5-.456.173-.11.384-.19.62-.256.516-.143 1.072-.072 1.29.267.148.23.166.518.077.707-.047.107-.12.19-.217.257a15.49 15.49 0 0 1-.928.792.006.006 0 0 1-.003.004c-.23.104-.508.15-.72.15-.122 0-.244-.025-.346-.062z" />
                </svg>
              </a>
              <a
                href="mailto:hello@suityourself.in"
                className="text-cream/70 hover:text-coral transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-indigo rounded-full p-2"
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
                className="text-cream/70 hover:text-coral transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-indigo rounded-full p-2"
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

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.quick.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.href}
                    className="text-cream/70 hover:text-coral transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-indigo rounded"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">{t('footer.support')}</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.support.map((link) => (
                <li key={link.key}>
                  <Link
                    to={link.href}
                    className="text-cream/70 hover:text-coral transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-indigo rounded"
                  >
                    {t(link.key)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-semibold text-lg mb-4">{t('footer.contact')}</h3>
            <address className="not-italic text-cream/70 space-y-3">
              <p>
                <a href="mailto:hello@suityourself.in" className="hover:text-coral transition-colors">{t('footer.email')}</a>
              </p>
              <p>
                <a href="tel:+919876543210" className="hover:text-coral transition-colors">{t('footer.phone')}</a>
              </p>
              <p>{t('footer.address')}</p>
            </address>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-cream/50 text-sm">{t('footer.rights')}</p>
          <p className="text-cream/50 text-sm">Made with care in Narasaraopet 💛</p>
        </div>
      </div>
    </footer>
  )
}