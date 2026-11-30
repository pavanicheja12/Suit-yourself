import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'

const areas = [
  'Narasaraopet',
  'Guntur',
  'Tenali',
  'Mangalagiri',
  'Ponnur',
  'Chilakaluripet',
  'Sattenapalle',
  'Vinukonda',
]

const outfitTypes = [
  'Blouse / Choli',
  'Kurti / Tunic',
  'Anarkali',
  'Lehenga / Skirt',
  'Salwar / Churidar',
  'Co-ord Set',
  'Dress',
  'Jacket / Blazer',
  'Saree Draping',
  'Alterations',
]

export function SearchBar({ onSearch }: { onSearch: (area: string, outfit: string) => void }) {
  const { t } = useLanguage()
  const [area, setArea] = useState('')
  const [outfit, setOutfit] = useState('')
  const [showAreaDropdown, setShowAreaDropdown] = useState(false)
  const [showOutfitDropdown, setShowOutfitDropdown] = useState(false)
  const areaInputRef = useRef<HTMLInputElement>(null)
  const outfitInputRef = useRef<HTMLInputElement>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch(area, outfit)
  }

  const filteredAreas = areas.filter(a =>
    a.toLowerCase().includes(area.toLowerCase())
  )
  const filteredOutfits = outfitTypes.filter(o =>
    o.toLowerCase().includes(outfit.toLowerCase())
  )

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-4xl mx-auto" role="search" aria-label="Find a tailor">
      <div className="flex flex-col sm:flex-row gap-3">
        {/* Area Input */}
        <div className="relative flex-1">
          <label htmlFor="area-search" className="label">{t('search.area')}</label>
          <div className="relative">
            <input
              ref={areaInputRef}
              id="area-search"
              type="text"
              value={area}
              onChange={(e) => setArea(e.target.value)}
              onFocus={() => setShowAreaDropdown(true)}
              onBlur={() => setTimeout(() => setShowAreaDropdown(false), 200)}
              placeholder={t('search.areaPlaceholder')}
              className="input-field pr-10"
              autoComplete="off"
              aria-autocomplete="list"
              aria-controls="area-listbox"
              aria-expanded={showAreaDropdown && filteredAreas.length > 0}
            />
            <svg
              className="absolute right-3 top-[38px] w-5 h-5 text-ink-light pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
            {showAreaDropdown && filteredAreas.length > 0 && (
              <ul
                id="area-listbox"
                role="listbox"
                className="absolute z-50 w-full mt-1 bg-white dark:bg-indigo/30 border border-ink/20 dark:border-ink/30 rounded-xl shadow-card-hover overflow-hidden"
              >
                {filteredAreas.map((a) => (
                  <li
                    key={a}
                    role="option"
                    onClick={() => { setArea(a); setShowAreaDropdown(false); }}
                    className="px-4 py-3 hover:bg-ink/5 dark:hover:bg-ink/10 cursor-pointer transition-colors"
                    aria-selected={area === a}
                  >
                    {a}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Outfit Input */}
        <div className="relative flex-1">
          <label htmlFor="outfit-search" className="label">{t('search.outfit')}</label>
          <div className="relative">
            <input
              ref={outfitInputRef}
              id="outfit-search"
              type="text"
              value={outfit}
              onChange={(e) => setOutfit(e.target.value)}
              onFocus={() => setShowOutfitDropdown(true)}
              onBlur={() => setTimeout(() => setShowOutfitDropdown(false), 200)}
              placeholder={t('search.outfitPlaceholder')}
              className="input-field pr-10"
              autoComplete="off"
              aria-autocomplete="list"
              aria-controls="outfit-listbox"
              aria-expanded={showOutfitDropdown && filteredOutfits.length > 0}
            />
            <svg
              className="absolute right-3 top-[38px] w-5 h-5 text-ink-light pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
            </svg>
            {showOutfitDropdown && filteredOutfits.length > 0 && (
              <ul
                id="outfit-listbox"
                role="listbox"
                className="absolute z-50 w-full mt-1 bg-white dark:bg-indigo/30 border border-ink/20 dark:border-ink/30 rounded-xl shadow-card-hover overflow-hidden max-h-60 overflow-y-auto"
              >
                {filteredOutfits.map((o) => (
                  <li
                    key={o}
                    role="option"
                    onClick={() => { setOutfit(o); setShowOutfitDropdown(false); }}
                    className="px-4 py-3 hover:bg-ink/5 dark:hover:bg-ink/10 cursor-pointer transition-colors"
                    aria-selected={outfit === o}
                  >
                    {o}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Search Button */}
        <button
          type="submit"
          className="btn-primary whitespace-nowrap self-end lg:self-center px-8"
          aria-label={t('search.button')}
        >
          {t('search.button')}
          <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </form>
  )
}

import { useRef } from 'react'