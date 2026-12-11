export type ListingStatus = 'For sale' | 'Coming soon' | 'Under contract';
export type PropertyType = 'Single-Family' | 'Townhome' | 'Condo' | 'Lot / Land';

export interface Listing {
  id: string;
  slug: string;
  price: number;
  status: ListingStatus;
  beds: number;
  baths: number;
  sqft: number;
  address: string;
  city: 'Plano' | 'Frisco' | 'Allen' | 'McKinney';
  state: 'TX';
  zip: string;
  propertyType: PropertyType;
  images: string[];
  imageAlts: string[];
  coordinates: { lat: number; lng: number };
  featured: boolean;
  createdAt: string;
}

export interface ComingSoonAreaCard {
  id: string;
  city: 'Plano' | 'Frisco' | 'Allen' | 'McKinney';
  neighborhoodLabel: string;
  summary: string;
  imageUrl: string;
  imageAlt: string;
}

// Structured real listing store — intentionally empty until MLS / client listings are added.
export const LISTINGS: Listing[] = [];

// 6 real Collin County photography cards shown when no active listings are supplied yet.
export const COMING_SOON_CARDS: ComingSoonAreaCard[] = [
  {
    id: 'cs-plano-central',
    city: 'Plano',
    neighborhoodLabel: 'Central & East Plano',
    summary: 'Upcoming listings in established tree-lined Plano neighborhoods.',
    imageUrl: '/src/assets/images/area_plano_tx_1796156921373.jpg',
    imageAlt: 'Brick and limestone home on a shaded residential street in Plano',
  },
  {
    id: 'cs-frisco-west',
    city: 'Frisco',
    neighborhoodLabel: 'Frisco Communities',
    summary: 'Get notified as new Frisco residential homes prepare for market.',
    imageUrl: '/src/assets/images/area_frisco_tx_1796156922143.jpg',
    imageAlt: 'Painted brick and cedar residence with welcoming front porch in Frisco',
  },
  {
    id: 'cs-allen-greenbelt',
    city: 'Allen',
    neighborhoodLabel: 'Allen Greenbelt Corridor',
    summary: 'Early alerts for upcoming single-family properties near Allen trails.',
    imageUrl: '/src/assets/images/area_allen_tx_1796156922136.jpg',
    imageAlt: 'Two-story brick home adjacent to a greenbelt walking trail in Allen',
  },
  {
    id: 'cs-mckinney-historic',
    city: 'McKinney',
    neighborhoodLabel: 'Historic District & Central McKinney',
    summary: 'Receive early notice on upcoming craftsman and neighborhood homes.',
    imageUrl: '/src/assets/images/area_mckinney_tx_1796156923347.jpg',
    imageAlt: 'Limestone craftsman-style residence with covered porch in McKinney',
  },
  {
    id: 'cs-plano-west',
    city: 'Plano',
    neighborhoodLabel: 'West Plano',
    summary: 'Sign up for new West Plano homes as soon as they become available.',
    imageUrl: '/src/assets/images/dfw_west_plano_estate_1796157956612.jpg',
    imageAlt: 'Two-story brick and cast-stone residence in West Plano',
  },
  {
    id: 'cs-mckinney-north',
    city: 'McKinney',
    neighborhoodLabel: 'North Collin County · McKinney',
    summary: 'Alerts for upcoming spacious homes across McKinney neighborhoods.',
    imageUrl: '/src/assets/images/dfw_mckinney_stone_home_1796157958087.jpg',
    imageAlt: 'Sunlit stone and painted-brick family home in McKinney',
  },
];

export interface SearchFilterState {
  mode: 'buy' | 'sell' | 'home-value';
  locations: string[];
  propertyType: string;
  minPrice: string;
  maxPrice: string;
  beds: string;
  baths: string;
  sort: 'newest' | 'price-asc' | 'price-desc';
}

export const PROPERTY_TYPE_OPTIONS = [
  { label: 'Any type', value: '' },
  { label: 'Single-Family', value: 'Single-Family' },
  { label: 'Townhome', value: 'Townhome' },
  { label: 'Condo', value: 'Condo' },
  { label: 'Lot / Land', value: 'Lot / Land' },
];

export const MIN_PRICE_OPTIONS = [
  { label: 'No min', value: '' },
  { label: '$350,000', value: '350000' },
  { label: '$450,000', value: '450000' },
  { label: '$550,000', value: '550000' },
  { label: '$650,000', value: '650000' },
  { label: '$750,000', value: '750000' },
  { label: '$900,000', value: '900000' },
];

export const MAX_PRICE_OPTIONS = [
  { label: 'No max', value: '' },
  { label: '$450,000', value: '450000' },
  { label: '$550,000', value: '550000' },
  { label: '$650,000', value: '650000' },
  { label: '$750,000', value: '750000' },
  { label: '$900,000', value: '900000' },
  { label: '$1,200,000', value: '1200000' },
  { label: '$1,500,000+', value: '1500000' },
];

export const BED_OPTIONS = [
  { label: 'Any beds', value: '' },
  { label: '2+ Beds', value: '2' },
  { label: '3+ Beds', value: '3' },
  { label: '4+ Beds', value: '4' },
  { label: '5+ Beds', value: '5' },
];

export const BATH_OPTIONS = [
  { label: 'Any baths', value: '' },
  { label: '2+ Baths', value: '2' },
  { label: '3+ Baths', value: '3' },
  { label: '4+ Baths', value: '4' },
];

export function filterAndSortListings(listings: Listing[], filters: SearchFilterState): Listing[] {
  const filtered = listings.filter((item) => {
    if (filters.locations.length > 0) {
      const matchesCity = filters.locations.some(
        (loc) => item.city.toLowerCase() === loc.toLowerCase() ||
          `${item.city} ${item.address}`.toLowerCase().includes(loc.toLowerCase())
      );
      if (!matchesCity) return false;
    }
    if (filters.propertyType && item.propertyType !== filters.propertyType) {
      return false;
    }
    if (filters.minPrice && item.price < Number(filters.minPrice)) {
      return false;
    }
    if (filters.maxPrice && item.price > Number(filters.maxPrice)) {
      return false;
    }
    if (filters.beds && item.beds < Number(filters.beds)) {
      return false;
    }
    if (filters.baths && item.baths < Number(filters.baths)) {
      return false;
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    if (filters.sort === 'price-asc') return a.price - b.price;
    if (filters.sort === 'price-desc') return b.price - a.price;
    return b.createdAt.localeCompare(a.createdAt);
  });
}
