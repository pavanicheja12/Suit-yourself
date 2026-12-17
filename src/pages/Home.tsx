import { HeroScene1 } from '../components/HeroScene1'
import { SearchBar } from '../components/SearchBar'
import { Steps } from '../components/Steps'
import { FeaturedTailors } from '../components/FeaturedTailors'
import HeroScene2 from '../components/HeroScene2'
import { PhoneMockup } from '../components/PhoneMockup'
import { Testimonials } from '../components/Testimonials'

export function Home() {
  const handleSearch = (area: string, outfit: string) => {
    console.log('Search:', { area, outfit })
    // Navigate to find-tailors page with query params
    const params = new URLSearchParams()
    if (area) params.set('area', area)
    if (outfit) params.set('outfit', outfit)
    window.location.href = `/find-tailors?${params.toString()}`
  }

  return (
    <>
      {/* Scene 1 Hero */}
      <HeroScene1 />

      {/* Search Section */}
      <section
        id="search-section"
        className="relative -mt-20 mb-16 px-4 z-30"
        aria-labelledby="search-title"
      >
        <div className="container-main">
          <div className="max-w-4xl mx-auto">
            <div className="card gradient-wash-indigo">
              <SearchBar onSearch={handleSearch} />
            </div>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <Steps />

      {/* Featured Tailors */}
      <FeaturedTailors />

      {/* Scene 2 - Saree Reuse */}
      <HeroScene2 />

      {/* Phone Mockup / App Flow */}
      <PhoneMockup />

      {/* Testimonials */}
      <Testimonials />

      {/* Case Study Note */}
      <section className="section bg-cream dark:bg-indigo" aria-labelledby="case-study-note">
        <div className="container-main">
          <div className="max-w-3xl mx-auto">
            <details className="card gradient-wash-fuchsia">
              <summary className="font-heading text-lg font-semibold text-indigo cursor-pointer flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 11l3 3L22 4" />
                  <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
                </svg>
                Portfolio Case Study Note — Home Page
              </summary>
              <div className="mt-4 space-y-2 text-ink-light text-sm">
                <p>
                  <strong>Problem solved:</strong> Customers in towns like Narasaraopet and Guntur can't find trusted tailors, see their work, or know availability. This page connects discovery (search), trust (featured tailors with verified badges), and emotion (Saree Reuse story) in one scroll.
                </p>
                <p>
                  <strong>Key decisions:</strong> 1) 3D hero scenes build emotional trust before showing UI; 2) Search is prominent but not overwhelming; 3) Steps use progressive disclosure — measure, choose, wear maps to the user journey; 4) Saree Reuse gets equal hero weight as core feature; 5) Phone mockup auto-plays for portfolio visitors but pauses on interaction.
                </p>
                <p>
                  <strong>Current prototype:</strong> Tailor discovery, booking confirmation, and order-tracking are frontend demonstrations; a live directory and booking service are not connected.
                </p>
              </div>
            </details>
          </div>
        </div>
      </section>
    </>
  )
}
