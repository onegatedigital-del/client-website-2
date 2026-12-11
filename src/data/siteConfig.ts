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
  agentTitle: 'Licensed Real Estate Broker',
  brokerageName: 'Crestline Realty Group',
  tagline: 'Thoughtful Representation for Modern Home Moves.',
  subline:
    'Independent residential advisory for buyers and sellers across Plano, Frisco, Allen, and McKinney.',
  citiesServed: ['Plano', 'Frisco', 'Allen', 'McKinney'] as const,
  headshotUrl: '/src/assets/images/demo_agent_portrait_1796983779856.jpg',
  headshotAlt:
    'Claire Bennett, Licensed Real Estate Broker with Crestline Realty Group serving Plano, Frisco, Allen, and McKinney',
  heroImageUrl: '/src/assets/images/hero_dfw_home_1796157539472.jpg',
  heroImageAlt: 'Architectural brick and limestone single-family residence in North Texas at dusk',
  features: {
    enableOpenHouses: false,
  },
  trustBarItems: [
    {
      id: 'direct',
      label: 'Direct Broker Representation',
      detail: 'Work one-on-one with your broker from first tour to closing table.',
      icon: 'shield' as const,
    },
    {
      id: 'expertise',
      label: 'Collin County Market Focus',
      detail: 'Block-by-block familiarity across Plano, Frisco, Allen, and McKinney.',
      icon: 'map' as const,
    },
    {
      id: 'pricing',
      label: 'Data-Backed Valuation & Strategy',
      detail: 'Clear comparable analysis before you make an offer or set a list price.',
      icon: 'compass' as const,
    },
    {
      id: 'communication',
      label: 'Structured Timeline Clarity',
      detail: 'Consistent updates through inspections, financing, and negotiation.',
      icon: 'message' as const,
    },
  ],
  about: {
    teaserCopy:
      'As an independent broker, Claire works directly with every client—combining quiet preparation, neighborhood-level pricing insight, and responsive advocacy so your move stays clear from start to finish.',
    serviceTags: ['Plano', 'Frisco', 'Allen', 'McKinney', 'Collin County'],
    storyParagraphs: [
      'Before opening an independent practice under Crestline Realty Group, Claire spent years guiding families and professionals through major residential transitions—seeing firsthand how much smoother a move feels when the broker leading your search is the same person sitting beside you at closing.',
      'Working independently across Collin County allows every client to receive focused, unhurried attention rather than being handed off to a large team. From established tree-lined neighborhoods in Plano and Allen’s connected greenbelt communities to newer enclaves in Frisco and historic streets in McKinney, every search starts with how you live day to day.',
      'Whether you are relocating to North Texas, moving up into a larger home, or preparing a property for sale, the goal stays simple: plain-spoken advice, realistic market numbers, and steady representation at every turn.',
    ],
    howIWork: [
      {
        number: '01',
        title: 'Listen & Align',
        description:
          'We start with your ideal timeline, neighborhood character, and financial comfort so every showing or prep step has purpose.',
      },
      {
        number: '02',
        title: 'Price & Position',
        description:
          'Whether structuring a competitive offer or launching a listing, decisions are grounded in local comparable sales—never guesswork.',
      },
      {
        number: '03',
        title: 'Negotiate & Close',
        description:
          'From inspections and appraisal review through closing documents, you have direct, accountable communication throughout.',
      },
    ],
  },
  // Intentionally blank for template deployment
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
