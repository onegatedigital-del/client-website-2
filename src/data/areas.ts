export interface AreaInfo {
  slug: 'plano' | 'frisco' | 'allen' | 'mckinney';
  name: 'Plano' | 'Frisco' | 'Allen' | 'McKinney';
  imageUrl: string;
  imageAlt: string;
  guidanceNote: string;
}

export const LOCAL_AREAS: AreaInfo[] = [
  {
    slug: 'plano',
    name: 'Plano',
    imageUrl: '/src/assets/images/area_plano_tx_1796156921373.jpg',
    imageAlt: 'Tree-lined street and brick limestone home in Plano, Collin County',
    guidanceNote:
      'Established neighborhoods, mature live oaks, and quick access across Legacy, West Plano, and Central Plano corridors.',
  },
  {
    slug: 'frisco',
    name: 'Frisco',
    imageUrl: '/src/assets/images/area_frisco_tx_1796156922143.jpg',
    imageAlt: 'Modern painted brick and cedar home with front porch in Frisco',
    guidanceNote:
      'Master-planned communities, newer architectural floor plans, and lively dining and recreation along the Dallas North Tollway.',
  },
  {
    slug: 'allen',
    name: 'Allen',
    imageUrl: '/src/assets/images/area_allen_tx_1796156922136.jpg',
    imageAlt: 'Warm brick two-story family home alongside a shaded greenbelt trail in Allen',
    guidanceNote:
      'Connected hike-and-bike greenbelts, welcoming residential streets, and convenient access across central Collin County.',
  },
  {
    slug: 'mckinney',
    name: 'McKinney',
    imageUrl: '/src/assets/images/area_mckinney_tx_1796156923347.jpg',
    imageAlt: 'Craftsman-inspired limestone home with shaded front porch in McKinney',
    guidanceNote:
      'Historic town square character paired with spacious North Collin County neighborhoods and tree-canopied streets.',
  },
];
