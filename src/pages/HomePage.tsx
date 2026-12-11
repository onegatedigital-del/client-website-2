import {
  ArrowRight,
  Building2,
  Compass,
  KeyRound,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Tag,
} from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LOCAL_AREAS } from '../data/areas';
import { COMING_SOON_CARDS, LISTINGS } from '../data/listings';
import { SITE_CONFIG } from '../data/siteConfig';
import { FadeInSection } from '../components/FadeInSection';
import { ComingSoonCard, ListingCard } from '../components/ListingCard';
import { SafeImage } from '../components/SafeImage';
import { SearchModule } from '../components/SearchModule';
import { GeneralContactForm } from '../components/forms/GeneralContactForm';
import { ListingAlertsForm } from '../components/forms/ListingAlertsForm';

function TrustIcon({ type }: { type: 'map' | 'shield' | 'message' | 'building' }) {
  if (type === 'map') return <MapPin className="w-5 h-5 text-[#8F6F40] shrink-0" aria-hidden="true" />;
  if (type === 'shield')
    return <ShieldCheck className="w-5 h-5 text-[#8F6F40] shrink-0" aria-hidden="true" />;
  if (type === 'message')
    return <MessageSquare className="w-5 h-5 text-[#8F6F40] shrink-0" aria-hidden="true" />;
  return <Building2 className="w-5 h-5 text-[#8F6F40] shrink-0" aria-hidden="true" />;
}

const SERVICES_PREVIEW = [
  {
    id: 'buy',
    title: 'Buy',
    headline: 'Find a home that fits your life',
    copy: 'Explore Collin County neighborhoods with clear pricing insight and steady guidance from first tour to keys.',
    href: '/services#buy',
    icon: KeyRound,
  },
  {
    id: 'sell',
    title: 'Sell',
    headline: 'Price it right and sell with confidence',
    copy: 'Thoughtful preparation, grounded market comparables, and calm contract negotiation at every step.',
    href: '/services#sell',
    icon: Tag,
  },
  {
    id: 'local-guidance',
    title: 'Local Guidance',
    headline: 'Neighborhood insight from someone who lives here',
    copy: 'Understand how Plano, Frisco, Allen, and McKinney compare before you decide where to put down roots.',
    href: '/services#local-guidance',
    icon: Compass,
  },
];

export function HomePage() {
  const { navigate } = useRouter();
  const featuredListings = LISTINGS.filter((l) => l.featured).slice(0, 3);
  const comingSoonThree = COMING_SOON_CARDS.slice(0, 3);
  const hasPhone = Boolean(SITE_CONFIG.contact.phone.trim());

  return (
    <div>
      {/* Section 1 — Hero (Full-width DFW dusk home, 35% navy overlay, NO headshot) */}
      <section className="relative bg-[#1B2A3A]">
        <div className="relative min-h-[70vh] lg:min-h-[88vh] flex items-center overflow-hidden">
          <img
            src={SITE_CONFIG.heroImageUrl}
            alt={SITE_CONFIG.heroImageAlt}
            loading="eager"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#1B2A3A]/35"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#1B2A3A]/75 via-[#1B2A3A]/30 to-[#1B2A3A]/45"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pb-32">
            <div className="max-w-3xl space-y-5">
              <p className="text-sm sm:text-base font-medium text-[#FAF8F5]">
                {SITE_CONFIG.agentName}, {SITE_CONFIG.agentTitle} · {SITE_CONFIG.brokerageName}
              </p>

              <h1 className="font-serif text-[38px] sm:text-5xl lg:text-[60px] font-semibold tracking-tight text-[#FAF8F5] leading-[1.1]">
                Opening Doors for DFW Families
              </h1>

              <p className="text-lg sm:text-xl text-[#FAF8F5]/95 max-w-xl leading-relaxed">
                {SITE_CONFIG.subline}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="/properties"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/properties');
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md border border-[#FAF8F5] text-[#FAF8F5] text-sm sm:text-base font-semibold hover:bg-[#FAF8F5]/10 transition-colors"
                >
                  Search homes
                </a>
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact', { focusTargetId: 'contact-page-name' });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm sm:text-base font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors"
                >
                  Book a consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Search Card overlapping hero bottom by 48px + Section 2 Trust bar */}
      <section className="bg-[#F1ECE4] border-b border-[#E4DED3]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
          <SearchModule variant="home" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {SITE_CONFIG.trustBarItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-1">
                <span className="w-10 h-10 rounded-lg border border-[#E4DED3] bg-[#FFFFFF] flex items-center justify-center shrink-0">
                  <TrustIcon type={item.icon} />
                </span>
                <span className="text-sm sm:text-[15px] font-medium text-[#1B2A3A]">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Featured Listings */}
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A] leading-tight">
              Featured Listings
            </h2>
            <p className="text-base sm:text-lg text-[#5B6573]">
              Curated homes across Plano, Frisco, Allen, and McKinney.
            </p>
          </div>

          {featuredListings.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {comingSoonThree.map((card) => (
                <ComingSoonCard
                  key={card.id}
                  card={card}
                  onSelectArea={(city) =>
                    navigate('/properties#alerts', { alertCity: city })
                  }
                />
              ))}
            </div>
          )}

          <div>
            <a
              href="/properties"
              onClick={(e) => {
                e.preventDefault();
                navigate('/properties');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md border border-[#1B2A3A] text-[#1B2A3A] text-sm font-semibold hover:bg-[#1B2A3A] hover:text-[#FAF8F5] transition-colors"
            >
              <span>View all listings</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <ListingAlertsForm
            idPrefix="home-alerts"
            compact
            heading="Get new listings first"
            buttonLabel="Get alerts"
          />
        </FadeInSection>
      </section>

      {/* Section 4 — Services Preview */}
      <section className="bg-[#F1ECE4] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A] leading-tight">
              How {SITE_CONFIG.agentFirstName} Can Help
            </h2>
            <p className="text-base sm:text-lg text-[#5B6573]">
              Clear guidance tailored to your timeline in North Texas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SERVICES_PREVIEW.map((service) => {
              const Icon = service.icon;
              return (
                <a
                  key={service.id}
                  href={service.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(service.href);
                  }}
                  className="card-lift group bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
                >
                  <div className="space-y-4">
                    <span className="w-11 h-11 rounded-lg border border-[#E4DED3] bg-[#FAF8F5] flex items-center justify-center text-[#8F6F40]">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="space-y-2">
                      <p className="text-xs font-semibold tracking-wide text-[#5B6573]">
                        {service.title}
                      </p>
                      <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A] leading-snug">
                        {service.headline}
                      </h3>
                      <p className="text-[15px] text-[#5B6573] leading-relaxed">
                        {service.copy}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B2A3A] group-hover:text-[#8F6F40] transition-colors">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </span>
                </a>
              );
            })}
          </div>
        </FadeInSection>
      </section>

      {/* Section 5 — Areas (4 full-bleed photo cards in a row desktop, 2x2 mobile, NO "Texas" on card) */}
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A] leading-tight">
              Collin County Communities
            </h2>
            <p className="text-base sm:text-lg text-[#5B6573]">
              Explore homes across Plano, Frisco, Allen, and McKinney.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {LOCAL_AREAS.map((area) => (
              <a
                key={area.slug}
                href="/properties"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/properties', {
                    searchPrefill: { mode: 'buy', locations: [area.name] },
                  });
                }}
                className="card-lift group relative aspect-[4/5] sm:aspect-[4/4] w-full overflow-hidden rounded-lg border border-[#E4DED3] bg-[#1B2A3A] block shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
              >
                <SafeImage
                  src={area.imageUrl}
                  alt={area.imageAlt}
                  roundedClassName="rounded-none"
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  fallbackLabel={area.name}
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1B2A3A]/85 via-[#1B2A3A]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-1">
                  <h3 className="font-serif text-[22px] sm:text-2xl font-semibold text-[#FAF8F5]">
                    {area.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#FAF8F5]/90 group-hover:text-[#B08D57] transition-colors">
                    <span>Explore homes</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 6 — About Teaser (Two columns: 4:5 photo left with thin brass outline offset, text right) */}
      <section className="bg-[#F1ECE4] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
            <div className="relative max-w-xs sm:max-w-sm mx-auto md:mx-0 w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-lg border border-[#B08D57]"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#FFFFFF] border border-[#E4DED3] shadow-[0_10px_30px_rgba(27,42,58,0.08)]">
                <SafeImage
                  src={SITE_CONFIG.headshotUrl}
                  alt={SITE_CONFIG.headshotAlt}
                  roundedClassName="rounded-none"
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={SITE_CONFIG.agentName}
                />
              </div>
            </div>

            <div className="space-y-5">
              <div className="space-y-1">
                <p className="text-sm font-medium text-[#5B6573]">
                  {SITE_CONFIG.agentTitle} · {SITE_CONFIG.brokerageName}
                </p>
                <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A] leading-tight">
                  Meet {SITE_CONFIG.agentName}
                </h2>
              </div>

              <p className="text-base sm:text-[17px] text-[#1F2A36] leading-[1.6]">
                {SITE_CONFIG.about.teaserCopy}
              </p>

              <div className="pt-1">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base font-semibold text-[#1B2A3A] hover:text-[#8F6F40] underline underline-offset-4 transition-colors"
                >
                  <span>Read {SITE_CONFIG.agentFirstName}’s story</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Section 7 & 8 — Open Houses & Reviews teasers rendered only when confirmed/supplied */}
      {SITE_CONFIG.features.enableOpenHouses && (
        <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-lg border border-[#E4DED3] bg-[#F1ECE4] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-semibold text-[#1B2A3A]">Open Houses</h2>
                <p className="text-[#5B6573]">Next open house announced soon.</p>
              </div>
              <a
                href="/open-houses"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/open-houses');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold"
              >
                View schedule
              </a>
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.reviews.length > 0 && (
        <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <h2 className="font-serif text-[28px] sm:text-4xl font-semibold text-[#1B2A3A]">
              Client Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SITE_CONFIG.reviews.slice(0, 3).map((review) => (
                <blockquote
                  key={review.id}
                  className="bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 space-y-3"
                >
                  <p className="text-sm text-[#1F2A36] leading-relaxed">“{review.text}”</p>
                  <footer className="text-xs font-semibold text-[#1B2A3A]">
                    {review.author} · {review.city}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 9 — CTA Band (Navy background, full width) */}
      <section className="bg-[#1B2A3A] text-[#FAF8F5] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
            <div className="space-y-6">
              <div className="space-y-3">
                <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#FAF8F5] leading-tight">
                  Let’s plan your next move.
                </h2>
                <p className="text-base sm:text-lg text-[#AEB7C4] leading-relaxed max-w-md">
                  Whether you are comparing neighborhoods in Plano and Frisco or preparing to list in Allen or McKinney, start the conversation with no pressure.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact', { focusTargetId: 'contact-page-name' });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm sm:text-base font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors whitespace-nowrap"
                >
                  Book a consultation
                </a>

                {hasPhone && (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md border border-[#FAF8F5]/75 text-[#FAF8F5] text-sm sm:text-base font-semibold hover:bg-[#FAF8F5]/10 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#B08D57]" aria-hidden="true" />
                    <span>Call {SITE_CONFIG.contact.phone}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="text-[#1F2A36]">
              <GeneralContactForm idPrefix="home-cta" />
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
