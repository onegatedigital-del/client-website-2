import { KeyRound } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LOCAL_AREAS } from '../data/areas';
import { SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const { navigate } = useRouter();

  const exploreLinks = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Properties', path: '/properties' },
    ...(SITE_CONFIG.features.enableOpenHouses
      ? [{ label: 'Open Houses', path: '/open-houses' }]
      : []),
    ...(SITE_CONFIG.reviews.length > 0 ? [{ label: 'Reviews', path: '/reviews' }] : []),
    { label: 'Contact', path: '/contact' },
  ];

  const hasPhone = Boolean(SITE_CONFIG.contact.phone.trim());
  const hasEmail = Boolean(SITE_CONFIG.contact.email.trim());
  const hasGbp = Boolean(SITE_CONFIG.contact.googleBusinessProfileUrl.trim());
  const hasLicense = Boolean(SITE_CONFIG.legal.licenseNumber.trim());

  return (
    <footer className="bg-[#1B2A3A] text-[#FAF8F5] border-t border-[#2A3B50]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-24 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-0 pb-12 border-b border-[#B08D57]/30">
          {/* Column 1 */}
          <div className="lg:pr-6 space-y-4">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('/');
              }}
              className="inline-flex items-center gap-2.5 text-[#FAF8F5]"
            >
              <span className="w-8 h-8 rounded-md border border-[#B08D57]/60 bg-[#FAF8F5]/5 flex items-center justify-center text-[#B08D57]">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight">
                {SITE_CONFIG.brandName}
              </span>
            </a>

            <div className="space-y-1 text-sm text-[#AEB7C4]">
              <p className="font-semibold text-[#FAF8F5]">
                {SITE_CONFIG.agentName}, {SITE_CONFIG.agentTitle}
              </p>
              <p>{SITE_CONFIG.brokerageName}</p>
              <p className="pt-1 leading-relaxed">
                Serving Plano, Frisco, Allen &amp; McKinney, Texas
              </p>
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:px-6 lg:border-l lg:border-[#B08D57]/30 space-y-3">
            <h2 className="font-serif text-base font-semibold text-[#FAF8F5]">Explore</h2>
            <ul className="space-y-1.5 text-sm text-[#AEB7C4]">
              {exploreLinks.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigate(link.path);
                    }}
                    className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div className="lg:px-6 lg:border-l lg:border-[#B08D57]/30 space-y-3">
            <h2 className="font-serif text-base font-semibold text-[#FAF8F5]">Services</h2>
            <ul className="space-y-1.5 text-sm text-[#AEB7C4]">
              <li>
                <a
                  href="/services#buy"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services#buy');
                  }}
                  className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                >
                  Buy a Home
                </a>
              </li>
              <li>
                <a
                  href="/services#sell"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services#sell');
                  }}
                  className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                >
                  Sell Your Home
                </a>
              </li>
              <li>
                <a
                  href="/services#local-guidance"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services#local-guidance');
                  }}
                  className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                >
                  Local Guidance
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Areas */}
          <div className="lg:px-6 lg:border-l lg:border-[#B08D57]/30 space-y-3">
            <h2 className="font-serif text-base font-semibold text-[#FAF8F5]">Areas</h2>
            <ul className="space-y-1.5 text-sm text-[#AEB7C4]">
              {LOCAL_AREAS.map((area) => (
                <li key={area.slug}>
                  <a
                    href="/properties"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/properties', {
                        searchPrefill: { mode: 'buy', locations: [area.name] },
                      });
                    }}
                    className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                  >
                    {area.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Connect */}
          <div className="lg:pl-6 lg:border-l lg:border-[#B08D57]/30 space-y-3">
            <h2 className="font-serif text-base font-semibold text-[#FAF8F5]">Connect</h2>
            <ul className="space-y-2 text-sm text-[#AEB7C4]">
              <li>
                <span className="inline-flex items-center min-h-[36px] text-[#AEB7C4]">
                  {SITE_CONFIG.legal.social.instagramLabel}
                </span>
              </li>
              <li>
                <span className="inline-flex items-center min-h-[36px] text-[#AEB7C4]">
                  {SITE_CONFIG.legal.social.facebookLabel}
                </span>
              </li>
              <li>
                {hasPhone ? (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`}
                    className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                  >
                    {SITE_CONFIG.contact.phone}
                  </a>
                ) : (
                  <span className="inline-flex items-center min-h-[36px] text-[#AEB7C4]">
                    Phone:
                  </span>
                )}
              </li>
              <li>
                {hasEmail ? (
                  <a
                    href={`mailto:${SITE_CONFIG.contact.email}`}
                    className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                  >
                    {SITE_CONFIG.contact.email}
                  </a>
                ) : (
                  <span className="inline-flex items-center min-h-[36px] text-[#AEB7C4]">
                    Email:
                  </span>
                )}
              </li>
              {hasGbp && (
                <li>
                  <a
                    href={SITE_CONFIG.contact.googleBusinessProfileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[36px] hover:text-[#B08D57] transition-colors"
                  >
                    Google Business Profile
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#AEB7C4]">
          <p>
            © 2026 {SITE_CONFIG.brandName}. All rights reserved. · Equal Housing Opportunity
            {hasLicense && ` · TX Real Estate License #${SITE_CONFIG.legal.licenseNumber}`}
          </p>
          <p>
            {SITE_CONFIG.agentName}, {SITE_CONFIG.agentTitle} · {SITE_CONFIG.brokerageName}
          </p>
        </div>
      </div>
    </footer>
  );
}
