export interface PageSEO {
  title: string;
  description: string;
}

const ROUTE_SEO: Record<string, PageSEO> = {
  '/': {
    title: 'Oak & Key | Claire Bennett, REALTOR® · Plano, Frisco, Allen & McKinney Homes',
    description:
      'Opening Doors for DFW Families. Explore residential homes in Plano, Frisco, Allen, and McKinney with Claire Bennett at Oak & Key.',
  },
  '/about': {
    title: 'About Claire Bennett | Oak & Key · Plano, Frisco, Allen & McKinney, TX',
    description:
      'Meet Claire Bennett, REALTOR with Crestline Realty Group. Calm, knowledgeable real estate guidance for families across Collin County and North Texas.',
  },
  '/services': {
    title: 'Buy & Sell Services | Collin County Real Estate | Oak & Key',
    description:
      'Clear guidance for buying a home, preparing to sell, and understanding local neighborhoods in Plano, Frisco, Allen, and McKinney.',
  },
  '/properties': {
    title: 'Homes for Sale in Plano, Frisco, Allen & McKinney, TX | Oak & Key',
    description:
      'Explore homes and sign up for new listing alerts across Plano, Frisco, Allen, and McKinney with Claire Bennett at Oak & Key.',
  },
  '/open-houses': {
    title: 'Open Houses | Plano, Frisco, Allen & McKinney, TX | Oak & Key',
    description:
      'Upcoming open houses across Plano, Frisco, Allen, and McKinney, Texas with Claire Bennett at Oak & Key.',
  },
  '/reviews': {
    title: 'Client Reviews | Claire Bennett, REALTOR® | Oak & Key',
    description:
      'Client feedback for Claire Bennett, REALTOR with Crestline Realty Group serving Plano, Frisco, Allen, and McKinney.',
  },
  '/contact': {
    title: 'Contact Claire Bennett | Oak & Key | Crestline Realty Group',
    description:
      'Start the conversation with Claire Bennett, REALTOR serving Plano, Frisco, Allen, and McKinney, TX.',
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
