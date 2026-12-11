import React, { useEffect, useRef, useState } from 'react';
import { MapPin, Search } from 'lucide-react';
import {
  BED_OPTIONS,
  MAX_PRICE_OPTIONS,
  MIN_PRICE_OPTIONS,
  PROPERTY_TYPE_OPTIONS,
  SearchFilterState,
} from '../data/listings';
import { useRouter } from '../context/RouterContext';

const CITIES = ['Plano', 'Frisco', 'Allen', 'McKinney'];

interface SearchModuleProps {
  onApplyFilters?: (filters: SearchFilterState) => void;
  variant?: 'home' | 'properties';
}

export function SearchModule({ onApplyFilters, variant = 'home' }: SearchModuleProps) {
  const { searchFilters, setSearchFilters, navigate } = useRouter();
  const [mode, setMode] = useState<SearchFilterState['mode']>(searchFilters.mode);
  const [locationText, setLocationText] = useState(searchFilters.locations[0] || '');
  const [propertyType, setPropertyType] = useState(searchFilters.propertyType);
  const [minPrice, setMinPrice] = useState(searchFilters.minPrice);
  const [maxPrice, setMaxPrice] = useState(searchFilters.maxPrice);
  const [beds, setBeds] = useState(searchFilters.beds);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [highlightedIdx, setHighlightedIdx] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMode(searchFilters.mode);
    setLocationText(searchFilters.locations[0] || '');
    setPropertyType(searchFilters.propertyType);
    setMinPrice(searchFilters.minPrice);
    setMaxPrice(searchFilters.maxPrice);
    setBeds(searchFilters.beds);
  }, [searchFilters]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const filteredCities = CITIES.filter((city) =>
    city.toLowerCase().includes(locationText.trim().toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);

    const nextFilters: SearchFilterState = {
      ...searchFilters,
      mode,
      locations: locationText.trim() ? [locationText.trim()] : [],
      propertyType,
      minPrice,
      maxPrice,
      beds,
    };

    setSearchFilters(nextFilters);

    if (onApplyFilters) {
      onApplyFilters(nextFilters);
      return;
    }

    if (mode === 'buy') {
      navigate('/properties', { searchPrefill: nextFilters });
    } else if (mode === 'sell') {
      navigate('/services#sell', { searchPrefill: nextFilters });
    } else {
      navigate('/services#home-valuation', { searchPrefill: nextFilters });
    }
  };

  const handleLocationKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setShowSuggestions(true);
      return;
    }
    if (!showSuggestions || filteredCities.length === 0) return;

    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev + 1) % filteredCities.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlightedIdx((prev) => (prev <= 0 ? filteredCities.length - 1 : prev - 1));
    } else if (e.key === 'Enter' && highlightedIdx >= 0) {
      e.preventDefault();
      setLocationText(filteredCities[highlightedIdx]);
      setShowSuggestions(false);
      setHighlightedIdx(-1);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setHighlightedIdx(-1);
    }
  };

  const modeHelperText =
    mode === 'buy'
      ? 'Search Plano, Frisco, Allen & McKinney homes'
      : mode === 'sell'
      ? 'Explore our four-step selling roadmap'
      : 'Request a comparable market valuation for your home';

  const buttonLabel =
    mode === 'buy' ? 'Search' : mode === 'sell' ? 'Sell guide' : 'Home value';

  return (
    <div
      ref={containerRef}
      className="bg-[#FFFFFF] border border-[#E2E5E3] rounded-xl p-4 sm:p-6 shadow-[0_12px_32px_rgba(17,19,21,0.06)]"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-[#E2E5E3]">
        <div
          role="tablist"
          aria-label="Search Mode"
          className="inline-flex items-center gap-1 p-1 rounded-md bg-[#F6F7F6] border border-[#E2E5E3] self-start"
        >
          {(
            [
              { id: 'buy', label: 'Buy' },
              { id: 'sell', label: 'Sell' },
              { id: 'home-value', label: 'Home Value' },
            ] as const
          ).map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`min-h-[38px] px-4 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111315] text-[#FFFFFF]'
                    : 'text-[#4F565E] hover:text-[#111315]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <p className="text-xs sm:text-sm font-medium text-[#4F565E]">{modeHelperText}</p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.95fr_0.85fr_0.85fr_0.75fr_auto] gap-3 items-end"
      >
        <div className="relative sm:col-span-2 lg:col-span-1">
          <label
            htmlFor={`search-location-${variant}`}
            className="block text-xs font-semibold text-[#111315] mb-1.5"
          >
            Location
          </label>
          <div className="relative">
            <MapPin
              className="w-4 h-4 text-[#1B4D3E] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={`search-location-${variant}`}
              type="text"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={showSuggestions && filteredCities.length > 0}
              aria-controls={`location-listbox-${variant}`}
              value={locationText}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                setLocationText(e.target.value);
                setShowSuggestions(true);
                setHighlightedIdx(-1);
              }}
              onKeyDown={handleLocationKeyDown}
              placeholder="Plano, Frisco, Allen, McKinney"
              className="w-full min-h-[44px] pl-9 pr-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315] placeholder:text-[#6B727B]"
            />
          </div>

          {showSuggestions && filteredCities.length > 0 && (
            <ul
              id={`location-listbox-${variant}`}
              role="listbox"
              className="absolute left-0 right-0 mt-1 z-30 bg-[#FFFFFF] border border-[#E2E5E3] rounded-lg shadow-[0_12px_32px_rgba(17,19,21,0.08)] py-1 max-h-48 overflow-auto"
            >
              {filteredCities.map((city, idx) => (
                <li
                  key={city}
                  role="option"
                  aria-selected={highlightedIdx === idx}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    setLocationText(city);
                    setShowSuggestions(false);
                  }}
                  className={`px-3 py-2.5 text-sm cursor-pointer flex items-center justify-between ${
                    highlightedIdx === idx
                      ? 'bg-[#EBF3F0] text-[#1B4D3E] font-semibold'
                      : 'text-[#111315] hover:bg-[#F6F7F6]'
                  }`}
                >
                  <span>{city}</span>
                  <span className="text-xs text-[#4F565E]">Collin County</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div>
          <label
            htmlFor={`search-property-type-${variant}`}
            className="block text-xs font-semibold text-[#111315] mb-1.5"
          >
            Property type
          </label>
          <select
            id={`search-property-type-${variant}`}
            value={propertyType}
            onChange={(e) => setPropertyType(e.target.value)}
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
            htmlFor={`search-min-price-${variant}`}
            className="block text-xs font-semibold text-[#111315] mb-1.5"
          >
            Min price
          </label>
          <select
            id={`search-min-price-${variant}`}
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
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
            htmlFor={`search-max-price-${variant}`}
            className="block text-xs font-semibold text-[#111315] mb-1.5"
          >
            Max price
          </label>
          <select
            id={`search-max-price-${variant}`}
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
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
            htmlFor={`search-beds-${variant}`}
            className="block text-xs font-semibold text-[#111315] mb-1.5"
          >
            Beds
          </label>
          <select
            id={`search-beds-${variant}`}
            value={beds}
            onChange={(e) => setBeds(e.target.value)}
            className="w-full min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E5E3] bg-[#F6F7F6] text-sm text-[#111315]"
          >
            {BED_OPTIONS.map((opt) => (
              <option key={opt.label} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full lg:w-auto min-h-[44px] px-6 py-2.5 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm font-semibold hover:bg-[#13382D] transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer sm:col-span-2 lg:col-span-1"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
          <span>{buttonLabel}</span>
        </button>
      </form>
    </div>
  );
}
