export interface PageSEO {
  title: string;
  description: string;
}

const ROUTE_SEO: Record<string, PageSEO> = {
  '/': {
    title: 'Oak & Key | Independent Residential Real Estate Advisory',
    description:
      'Thoughtful residential representation for buyers and sellers across Plano, Frisco, Allen, and McKinney with Claire Bennett at Oak & Key.',
  },
  '/about': {
    title: 'About Claire Bennett | Oak & Key Residential Real Estate',
    description:
      'Meet Claire Bennett, Licensed Real Estate Broker offering direct, one-on-one residential representation across Collin County.',
  },
  '/services': {
    title: 'Buyer, Seller & Neighborhood Services | Oak & Key',
    description:
      'Structured buyer plans, comparable home valuations, and neighborhood guidance across Plano, Frisco, Allen, and McKinney.',
  },
  '/properties': {
    title: 'Properties & Listing Alerts | Plano, Frisco, Allen & McKinney | Oak & Key',
    description:
      'Browse available residential properties or register for direct listing alerts across Collin County with Oak & Key.',
  },
  '/open-houses': {
    title: 'Open Houses | Oak & Key Residential Real Estate',
    description: 'Upcoming open houses across Plano, Frisco, Allen, and McKinney with Oak & Key.',
  },
  '/reviews': {
    title: 'Client Reviews | Oak & Key Residential Real Estate',
    description: 'Client feedback for Claire Bennett at Oak & Key Residential Real Estate.',
  },
  '/contact': {
    title: 'Contact | Oak & Key Residential Real Estate',
    description:
      'Schedule a private buyer or seller consultation with Claire Bennett at Oak & Key.',
  },
};

export function applyPageSEO(pathname: string) {
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';
  const seo = ROUTE_SEO[normalized] ?? ROUTE_SEO['/'];

  document.title = seo.title;

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  const canonicalHref = `${window.location.origin}${normalized}`;
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalHref);
}
