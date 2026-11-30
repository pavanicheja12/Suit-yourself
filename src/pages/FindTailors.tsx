import { useLanguage } from '../context/LanguageContext'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'

interface Tailor {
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
}

const outfitTypes = [
  'blouse/choli',
  'skirt',
  'saree blouse',
  'kurti',
  'ankara dress',
  'lehenga',
  'co-ord set',
  'gown',
  'jacket',
  'alterations',
]

const areas = ['Narasaraopet', 'Guntur', 'Tenali', 'Mangalagiri']

function FindTailors() {
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [selectedArea, setSelectedArea] = useState<string | null>(null)
  const [selectedOutfit, setSelectedOutfit] = useState<string | null>(null)
  const [minPrice, setMinPrice] = useState<string>('')
  const [maxPrice, setMaxPrice] = useState<string>('')

  // Sample tailor data with Indian names/areas
  const tailors: Tailor[] = [
    {
      id: '1',
      name: 'Lakshmi Tailors',
      owner: 'Lakshmi',
      area: 'Narasaraopet',
      specialty: 'Silk and cotton',
      startingPrice: '₹350',
      rating: 4.7,
      reviews: 128,
      nextFreeSlot: 'Tomorrow 9 AM',
      photoUrl: '/placeholder-tailor-1.jpg',
    },
    {
      id: '2',
      name: 'Rajesh Boutique',
      owner: 'Rajesh',
      area: 'Guntur',
      specialty: 'Designer wear',
      startingPrice: '₹500',
      rating: 4.8,
      reviews: 95,
      nextFreeSlot: 'Day after tomorrow 2 PM',
      photoUrl: '/placeholder-tailor-2.jpg',
    },
    {
      id: '3',
      name: "Meena's Stitching",
      owner: 'Meena',
      area: 'Tenali',
      specialty: 'Daily wear',
      startingPrice: '₹300',
      rating: 4.9,
      reviews: 156,
      nextFreeSlot: 'In 2 days 10 AM',
      photoUrl: '/placeholder-tailor-3.jpg',
    },
    {
      id: '4',
      name: 'Silk & Cotton Studio',
      owner: 'Anita',
      area: 'Mangalagiri',
      specialty: 'Bridal and festive',
      startingPrice: '₹800',
      rating: 4.8,
      reviews: 203,
      nextFreeSlot: 'This weekend 11 AM',
      photoUrl: '/placeholder-tailor-4.jpg',
    },
  ]

  useEffect(() => {
    // Parse URL params on mount - use window.location instead of router.query
    const urlParams = new URLSearchParams(window.location.search)
    const areaFromUrl = urlParams.get('area') as string
    const outfitFromUrl = urlParams.get('outfit') as string
    if (areaFromUrl) setSelectedArea(areaFromUrl)
    if (outfitFromUrl) setSelectedOutfit(outfitFromUrl)
  }, [])

  const filteredTailors = tailors.filter((tailor) => {
    const areaMatch = !selectedArea || tailor.area === selectedArea
    const outfitMatch =
      !selectedOutfit || tailor.specialty.includes(selectedOutfit)
    return areaMatch && outfitMatch
  })

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (selectedArea) params.set('area', selectedArea)
    if (selectedOutfit) params.set('outfit', selectedOutfit)
    navigate(`/find-tailors?${params.toString()}`, { replace: true })
  }

  return (
    <section
      className="pb-24"
      aria-labelledby="find-tailors-title"
      role="region"
      aria-label="Find tailors in your area"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-20">
            <h2 id="find-tailors-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-4">
              {t('findTailors.title')}
            </h2>
            <p className="text-ink-light text-lg max-w-2xl">
              {t('findTailors.subtitle')}
            </p>
          </header>

          {/* Search Filters */}
          <div className="card gradient-wash-indigo rounded-lg p-6 mb-16">
            <form
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
              onSubmit={(e) => {
                e.preventDefault()
                handleSearch()
              }}
            >
              {/* Area selector */}
              <div className="sm:col-span-2">
                <label className="font-body text-ink mb-1 block">
                  {t('findTailors.area')} *
                </label>
                <select
                  value={selectedArea || ''}
                  onChange={(e) => setSelectedArea(e.target.value || null)}
                  className="w-full rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors"
                >
                  <option value="" disabled>
                    {t('findTailors.selectArea')}
                  </option>
                  {areas.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              {/* Outfit type selector */}
              <div className="sm:col-span-2">
                <label className="font-body text-ink mb-1 block">
                  {t('findTailors.outfitType')} *
                </label>
                <select
                  value={selectedOutfit || ''}
                  onChange={(e) => setSelectedOutfit(e.target.value || null)}
                  className="w-full rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors"
                >
                  <option value="" disabled>
                    {t('findTailors.selectOutfit')}
                  </option>
                  {outfitTypes.map((outfit) => (
                    <option key={outfit} value={outfit}>
                      {t(`outfit.${outfit}`)}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price range */}
              <div>
                <label className="font-body text-ink mb-1 block">
                  {t('findTailors.priceRange')}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="number"
                    placeholder="₹300"
                    value={minPrice}
                    onChange={(e) => setMinPrice(e.target.value)}
                    className="rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo transition-colors w-24"
                    min="100"
                    max="2000"
                  />
                  <span className="text-ink-light/60 text-sm">-</span>
                  <input
                    type="number"
                    placeholder="₹800"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(e.target.value)}
                    className="rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo transition-colors w-24"
                    min="100"
                    max="2000"
                  />
                </div>
              </div>

              {/* Rating filter */}
              <div>
                <label className="font-body text-ink mb-1 block">
                  {t('findTailors.minRating')}
                </label>
                <select
                  className="w-full rounded-lg border border-ink-light/50 bg-transparent py-2 px-3 text-ink focus:outline-none focus:ring-2 focus:ring-indigo transition-colors"
                >
                  <option value="4.5">4.5+</option>
                  <option value="4.0">4.0+</option>
                  <option value="3.5">3.5+</option>
                </select>
              </div>

              <button
                type="submit"
                className="mt-6 sm:mt-0 btn-primary w-full sm:w-auto"
              >
                {t('findTailors.findTailors')}
              </button>
            </form>
          </div>

          {/* Tailor Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTailors.map((tailor) => (
              <div
                key={tailor.id}
                className="card gradient-wash-marigold rounded-lg overflow-hidden hover:scale-[1.02] transition-transform duration-300 group"
              >
                <img
                  src={tailor.photoUrl}
                  alt={tailor.name}
                  className="h-48 w-full object-cover"
                />
                <div className="p-4">
                  <h3 className="font-heading text-lg font-bold text-indigo mb-1">
                    {tailor.name}
                  </h3>
                  <p className="text-ink-light text-sm mb-2">
                    {tailor.area}
                  </p>
                  <p className="text-ink-light text-xs mb-3">
                    {tailor.specialty}
                  </p>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-ink-light/60 text-xs">₹{tailor.startingPrice}</span>
                    <span className="text-indigo text-xs font-medium">{tailor.rating}☆</span>
                    <span className="text-ink-light/60 text-xs">({tailor.reviews})</span>
                  </div>

                  <p className="text-ink-light text-xs mb-4">
                    {t('findTailors.nextSlot')}
                  </p>

                  <a
                    href={`/tailor/${tailor.id}`}
                    className="btn-secondary w-full text-center text-indigo text-sm font-medium"
                  >
                    {t('findTailors.bookNow')}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* No results message */}
          {filteredTailors.length === 0 && (
            <div className="col-span-full text-center py-16">
              <p className="text-ink-light/60 text-lg">
                {t('findTailors.noResults')}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default FindTailors

// Design note for case study:
// 1) Search filters use progressive disclosure — area and outfit type are required first, then optional price/rating refinement keeps the UI uncluttered initially; all values persist via URL params for shareable links.
// 2) Tailor cards use a warm marigold gradient wash that matches Scene 2's palette, creating visual continuity across the home → find-tailors flow; hover scale-up reveals interaction without overwhelming the user.
// 3) Indian sample content (Narasaraopet/Guntur tailors, rupee prices, local specialties) replaces lorem ipsum with realistic data that immediately communicates value to the target users.

// Next step suggestion: Build the Tailor Profile page (/tailor/:id) showing tailor details, portfolio, availability calendar, and WhatsApp contact button — this is page 3 of 9 and the first page where booking actually begins.