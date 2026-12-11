export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  text: string;
  date: string;
}

export interface OpenHouseItem {
  id: string;
  date: string;
  startTime: string;
  endTime: string;
  address: string;
  city: string;
  imageUrl: string;
  imageAlt: string;
}

export const SITE_CONFIG = {
  brandName: 'Oak & Key',
  agentName: 'Claire Bennett',
  agentFirstName: 'Claire',
  agentTitle: 'REALTOR®',
  brokerageName: 'Crestline Realty Group',
  tagline: 'Opening Doors for DFW Families.',
  subline: 'Your next chapter, your next dream.',
  citiesServed: ['Plano', 'Frisco', 'Allen', 'McKinney'] as const,
  headshotUrl: '/src/assets/images/demo_agent_portrait_1796983779856.jpg',
  headshotAlt:
    'Claire Bennett, REALTOR with Crestline Realty Group serving Plano, Frisco, Allen, and McKinney in Collin County, Texas',
  heroImageUrl: '/src/assets/images/hero_dfw_home_1796157539472.jpg',
  heroImageAlt: 'Brick and limestone residential home at dusk in Collin County, North Texas',
  features: {
    enableOpenHouses: false,
  },
  trustBarItems: [
    { id: 'expertise', label: 'Local DFW expertise', icon: 'map' as const },
    { id: 'support', label: 'Full-service support', icon: 'shield' as const },
    { id: 'communication', label: 'Responsive communication', icon: 'message' as const },
    { id: 'brokerage', label: 'Crestline Realty Group', icon: 'building' as const },
  ],
  about: {
    teaserCopy:
      'Rooted in North Texas and dedicated to a thoughtful, low-pressure experience, Claire guides families across Plano, Frisco, Allen, and McKinney through every step of buying or selling a home.',
    serviceTags: ['Plano', 'Frisco', 'Allen', 'McKinney', 'Collin County'],
    storyParagraphs: [
      'Before stepping into residential real estate, Claire spent years advising families through major life transitions—learning early on that clear preparation and honest communication make every big decision feel manageable.',
      'Living and working across Collin County gives her firsthand familiarity with how neighboring communities differ—from Plano’s established tree-lined streets and Allen’s connected greenbelts to newer master-planned pockets in Frisco and historic corners of McKinney.',
      'Clients appreciate a calm, organized approach with zero sales pressure: straight answers on pricing, realistic timelines, and steady follow-through from the first neighborhood tour to the closing table.',
    ],
    howIWork: [
      {
        number: '01',
        title: 'Listen',
        description:
          'We start with your goals, timeline, and what matters most in a home or sale.',
      },
      {
        number: '02',
        title: 'Plan',
        description:
          'A clear plan with pricing, neighborhoods, and next steps, explained plainly.',
      },
      {
        number: '03',
        title: 'Close',
        description:
          'Steady communication through negotiation, inspection, and closing.',
      },
    ],
  },
  // Kept intentionally blank for template buyers to populate
  contact: {
    phone: '',
    email: '',
    officeAddress: '',
    hours: '',
    googleBusinessProfileUrl: '',
  },
  reviews: [] as ReviewItem[],
  openHouses: [] as OpenHouseItem[],
  legal: {
    licenseNumber: '',
    social: {
      instagramLabel: 'Instagram',
      facebookLabel: 'Facebook',
    },
  },
};
