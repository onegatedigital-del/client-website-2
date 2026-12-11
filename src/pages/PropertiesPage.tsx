import { useState } from 'react';
import { ChevronDown, LayoutGrid, Map, SlidersHorizontal } from 'lucide-react';
import { DEFAULT_FILTERS, useRouter } from '../context/RouterContext';
import {
  BATH_OPTIONS,
  BED_OPTIONS,
  COMING_SOON_CARDS,
  filterAndSortListings,
  LISTINGS,
  MAX_PRICE_OPTIONS,
  MIN_PRICE_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  SearchFilterState,
} from '../data/listings';
import { ComingSoonCard, ListingCard } from '../components/ListingCard';
import { ListingAlertsForm } from '../components/forms/ListingAlertsForm';

const CITIES = ['Plano', 'Frisco', 'Allen', 'McKinney'] as const;
const PAGE_SIZE = 6;

export function PropertiesPage() {
  const { searchFilters, setSearchFilters, alertCityPrefill, setAlertCityPrefill } = useRouter();
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filteredListings = filterAndSortListings(LISTINGS, searchFilters);
  const paginatedListings = filteredListings.slice(0, visibleCount);

  const toggleLocation = (city: string) => {
    setSearchFilters((prev) => {
      const exists = prev.locations.includes(city);
      const nextLocations = exists
        ? prev.locations.filter((c) => c !== city)
        : [...prev.locations, city];
      return { ...prev, locations: nextLocations };
    });
  };

  const resetFilters = () => {
    setSearchFilters(DEFAULT_FILTERS);
  };

  const hasActiveFilters =
    searchFilters.locations.length > 0 ||
    Boolean(searchFilters.propertyType) ||
    Boolean(searchFilters.minPrice) ||
    Boolean(searchFilters.maxPrice) ||
    Boolean(searchFilters.beds) ||
    Boolean(searchFilters.baths);

  const handleSelectComingSoonArea = (city: string) => {
    setAlertCityPrefill(city);
    const el = document.getElementById('alerts');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* Page header */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
            Residential Portfolio
          </p>
          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#111315] leading-tight">
            Properties
          </h1>
          <p className="text-base sm:text-lg text-[#4F565E]">
            Homes across Plano, Frisco, Allen, and McKinney.
          </p>
        </div>
      </section>

      {/* Sticky Filter Bar (desktop) / Collapsible (mobile) */}
      <section className="md:sticky md:top-[64px] z-30 bg-[#FFFFFF] border-b border-[#E2E5E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 space-y-4">
          <div className="flex md:hidden items-center justify-between gap-3">
            <button
              type="button"
              aria-expanded={mobileFiltersOpen}
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="inline-flex items-center justify-between gap-2 min-h-[44px] px-4 py-2 rounded-md border border-[#E2E5E3] bg-[#F6F7F6] text-sm font-semibold text-[#111315] flex-1 cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-[#1B4D3E]" aria-hidden="true" />
                <span>Filters</span>
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform ${
                  mobileFiltersOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[44px] px-3 text-xs font-semibold text-[#1B4D3E] underline underline-offset-4 cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>

          <div
            className={`${
              mobileFiltersOpen ? 'block' : 'hidden'
            } md:block space-y-4`}
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <fieldset className="flex flex-wrap items-center gap-2">
                <legend className="sr-only">Filter by city</legend>
                <span className="text-xs font-semibold text-[#4F565E] mr-1">Locations:</span>
                {CITIES.map((city) => {
                  const selected = searchFilters.locations.includes(city);
                  return (
                    <button
                      key={city}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => toggleLocation(city)}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-md border text-xs font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#111315] border-[#111315] text-[#FFFFFF]'
                          : 'bg-[#F6F7F6] border-[#E2E5E3] text-[#111315] hover:border-[#1B4D3E]'
                      }`}
                    >
                      {city}
                    </button>
                  );
                })}
              </fieldset>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="hidden md:inline-flex items-center min-h-[36px] text-xs font-semibold text-[#111315] hover:text-[#1B4D3E] underline underline-offset-4 cursor-pointer"
                >
                  Reset filters
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
              <div>
                <label
                  htmlFor="prop-filter-type"
                  className="block text-xs font-semibold text-[#111315] mb-1"
                >
                  Property type
                </label>
                <select
                  id="prop-filter-type"
                  value={searchFilters.propertyType}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({ ...prev, propertyType: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
                >
                  {PROPERTY_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-filter-min"
                  className="block text-xs font-semibold text-[#111315] mb-1"
                >
                  Min price
                </label>
                <select
                  id="prop-filter-min"
                  value={searchFilters.minPrice}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({ ...prev, minPrice: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
                >
                  {MIN_PRICE_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-filter-max"
                  className="block text-xs font-semibold text-[#111315] mb-1"
                >
                  Max price
                </label>
                <select
                  id="prop-filter-max"
                  value={searchFilters.maxPrice}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({ ...prev, maxPrice: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
                >
                  {MAX_PRICE_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-filter-beds"
                  className="block text-xs font-semibold text-[#111315] mb-1"
                >
                  Beds
                </label>
                <select
                  id="prop-filter-beds"
                  value={searchFilters.beds}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({ ...prev, beds: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
                >
                  {BED_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-filter-baths"
                  className="block text-xs font-semibold text-[#111315] mb-1"
                >
                  Baths
                </label>
                <select
                  id="prop-filter-baths"
                  value={searchFilters.baths}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({ ...prev, baths: e.target.value }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
                >
                  {BATH_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="prop-filter-sort"
                  className="block text-xs font-semibold text-[#111315] mb-1"
                >
                  Sort
                </label>
                <select
                  id="prop-filter-sort"
                  value={searchFilters.sort}
                  onChange={(e) =>
                    setSearchFilters((prev) => ({
                      ...prev,
                      sort: e.target.value as SearchFilterState['sort'],
                    }))
                  }
                  className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
                >
                  <option value="newest">Newest</option>
                  <option value="price-asc">Price low–high</option>
                  <option value="price-desc">Price high–low</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F6F7F6] section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {/* Top toolbar: Results count + List | Map toggle */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-medium text-[#4F565E] tabular-nums">
              Showing {filteredListings.length} homes
            </p>

            <div
              role="group"
              aria-label="View mode"
              className="inline-flex items-center gap-1 p-1 rounded-md bg-[#FFFFFF] border border-[#E2E5E3]"
            >
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#111315] text-[#FFFFFF]'
                    : 'text-[#4F565E] hover:text-[#111315]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('map')}
                className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-[#111315] text-[#FFFFFF]'
                    : 'text-[#4F565E] hover:text-[#111315]'
                }`}
              >
                <Map className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Map</span>
              </button>
            </div>
          </div>

          {viewMode === 'map' ? (
            <div className="rounded-xl border border-[#E2E5E3] bg-[#FFFFFF] p-8 sm:p-14 text-center space-y-4">
              <div className="mx-auto w-14 h-14 rounded-lg border border-[#1B4D3E]/25 bg-[#EBF3F0] flex items-center justify-center text-[#1B4D3E]">
                <Map className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1.5 max-w-md mx-auto">
                <h2 className="font-serif text-2xl font-semibold text-[#111315]">
                  Map loads when listings are added
                </h2>
                <p className="text-sm text-[#4F565E]">
                  Interactive property pins for Plano, Frisco, Allen, and McKinney appear here as active MLS listings are published.
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-2 pt-2">
                {CITIES.map((city) => (
                  <span
                    key={city}
                    className="px-3 py-1.5 rounded-md bg-[#F6F7F6] border border-[#E2E5E3] text-xs font-medium text-[#111315]"
                  >
                    {city}
                  </span>
                ))}
              </div>
            </div>
          ) : filteredListings.length > 0 ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedListings.map((listing) => (
                  <ListingCard key={listing.id} listing={listing} />
                ))}
              </div>

              {filteredListings.length > visibleCount && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                    className="min-h-[44px] px-6 py-3 rounded-md border border-[#111315] text-[#111315] text-sm font-semibold hover:bg-[#111315] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                  >
                    Load more
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-10">
              <div
                id="alerts"
                className="rounded-xl border border-[#E2E5E3] bg-[#FFFFFF] p-6 sm:p-8 space-y-6 scroll-mt-28"
              >
                <div className="space-y-1.5">
                  <h2 className="font-serif text-[28px] sm:text-3xl font-semibold text-[#111315]">
                    New listings are coming soon
                  </h2>
                  <p className="text-base text-[#4F565E]">
                    Share your search criteria and receive updates as homes become available.
                  </p>
                </div>

                <ListingAlertsForm
                  idPrefix="properties-alerts"
                  heading="Set up listing alerts"
                  initialArea={alertCityPrefill || searchFilters.locations[0] || 'All four cities'}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {COMING_SOON_CARDS.filter((card) =>
                  searchFilters.locations.length === 0
                    ? true
                    : searchFilters.locations.some(
                        (loc) => loc.toLowerCase() === card.city.toLowerCase()
                      )
                ).map((card) => (
                  <ComingSoonCard
                    key={card.id}
                    card={card}
                    onSelectArea={handleSelectComingSoonArea}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
