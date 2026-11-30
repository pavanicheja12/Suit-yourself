import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageContext'

const navItems = [
  { key: 'nav.home', href: '/' },
  { key: 'nav.find', href: '/find-tailors' },
  { key: 'nav.fabric', href: '/fabric-guide' },
  { key: 'nav.saree', href: '/saree-reuse' },
  { key: 'nav.tailors', href: '/for-tailors' },
  { key: 'nav.about', href: '/about' },
  { key: 'nav.contact', href: '/contact' },
]

export function Header() {
  const { language, setLanguage, t } = useLanguage()
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
  }, [location])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-cream/95 dark:bg-indigo/95 backdrop-blur-md shadow-soft'
          : 'bg-transparent'
      }`}
      role="banner"
    >
      <nav
        className="container-main"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 font-heading font-bold text-xl lg:text-2xl text-indigo focus:outline-none focus:ring-2 focus:ring-indigo focus:ring-offset-2 focus:ring-offset-cream dark:focus:ring-offset-indigo rounded-lg px-2 py-1"
            aria-label="Suit Yourself Home"
          >
            <svg
              width="32"
              height="32"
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
            <span className="hidden sm:block">Suit Yourself</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className={`font-body text-sm font-medium transition-colors duration-200 relative ${
                  location.pathname === item.href
                    ? 'text-indigo'
                    : 'text-ink-light hover:text-indigo'
                }`}
                aria-current={location.pathname === item.href ? 'page' : undefined}
              >
                {t(item.key)}
                {location.pathname === item.href && (
                  <span
                    className="absolute bottom-[-6px] left-0 right-0 h-1 bg-coral rounded-full animate-scale-in"
                    aria-hidden="true"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'te' : 'en')}
              className="flex items-center gap-1 px-3 py-1.5 bg-cream dark:bg-indigo/30 border border-ink/10 dark:border-ink/20 rounded-full text-sm font-medium text-ink-light hover:text-ink transition-colors focus:outline-none focus:ring-2 focus:ring-indigo"
              aria-label={language === 'en' ? 'Switch to Telugu' : 'Switch to English'}
            >
              <span className="hidden sm:inline">{t('nav.language')}</span>
              <span className="w-5 h-5 bg-indigo rounded-full flex items-center justify-center">
                <span className="text-[10px] font-bold text-cream">{language === 'en' ? 'TE' : 'EN'}</span>
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-ink hover:bg-ink/5 transition-colors focus:outline-none focus:ring-2 focus:ring-indigo"
              aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
            >
              {isMobileMenuOpen ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M3 12h18M3 6h18M3 18h18" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            id="mobile-menu"
            className="lg:hidden overflow-hidden transition-all duration-300 ease-out bg-cream dark:bg-indigo border-t border-ink/10 dark:border-ink/20 animate-slide-down"
            role="navigation"
            aria-label="Mobile navigation"
          >
            <div className="container-main py-4 space-y-2">
              {navItems.map((item) => (
                <Link
                  key={item.key}
                  to={item.href}
                  className={`block px-4 py-3 rounded-xl font-body font-medium transition-all duration-200 ${
                    location.pathname === item.href
                      ? 'bg-indigo/10 text-indigo'
                      : 'text-ink-light hover:bg-ink/5 hover:text-ink'
                  }`}
                  aria-current={location.pathname === item.href ? 'page' : undefined}
                >
                  {t(item.key)}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}