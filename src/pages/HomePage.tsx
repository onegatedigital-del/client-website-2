import {
  ArrowRight,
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

function TrustIcon({ type }: { type: 'map' | 'shield' | 'message' | 'compass' }) {
  if (type === 'map') return <MapPin className="w-5 h-5 text-[#1B4D3E] shrink-0" aria-hidden="true" />;
  if (type === 'shield')
    return <ShieldCheck className="w-5 h-5 text-[#1B4D3E] shrink-0" aria-hidden="true" />;
  if (type === 'message')
    return <MessageSquare className="w-5 h-5 text-[#1B4D3E] shrink-0" aria-hidden="true" />;
  return <Compass className="w-5 h-5 text-[#1B4D3E] shrink-0" aria-hidden="true" />;
}

const SERVICES_PREVIEW = [
  {
    id: 'buy',
    number: '01',
    title: 'Buy Representation',
    headline: 'Find a home that fits how you live',
    copy: 'Explore Collin County neighborhoods with pricing context, private tour coordination, and direct broker advocacy from offer to keys.',
    href: '/services#buy',
    icon: KeyRound,
  },
  {
    id: 'sell',
    number: '02',
    title: 'Sell & Valuation',
    headline: 'Position your property with precision',
    copy: 'Thoughtful preparation, grounded neighborhood comparables, and disciplined contract negotiation designed to protect your equity.',
    href: '/services#sell',
    icon: Tag,
  },
  {
    id: 'local-guidance',
    number: '03',
    title: 'Local Guidance',
    headline: 'Understand every block before deciding',
    copy: 'Compare Plano, Frisco, Allen, and McKinney side by side—from school boundaries and commute corridors to micro-market trends.',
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
      {/* Section 1 — Atmospheric Full-Bleed Forest-Obsidian Hero Skin */}
      <section className="relative bg-[#0D1A16]">
        <div className="relative min-h-[450px] lg:min-h-[500px] flex items-center overflow-hidden">
          <img
            src={SITE_CONFIG.heroImageUrl}
            alt={SITE_CONFIG.heroImageAlt}
            loading="eager"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured directional scrim for high contrast on left copy while letting warm architectural home glow on right */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#0C1915]/95 via-[#0C1915]/78 to-[#0C1915]/28"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0C1915]/88 via-transparent to-[#0C1915]/35"
          />

          <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-20 sm:pb-24">
            <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-end">
              <div className="space-y-5 max-w-2xl">
                <p className="text-xs sm:text-sm font-medium text-[#CBE3D8]">
                  <span>{SITE_CONFIG.agentName}</span>
                  <span className="mx-2 text-[#FFFFFF]/40" aria-hidden="true">
                    ·
                  </span>
                  <span>{SITE_CONFIG.agentTitle}</span>
                  <span className="mx-2 text-[#FFFFFF]/40" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#FFFFFF]/85">{SITE_CONFIG.brokerageName}</span>
                </p>

                <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[58px] font-semibold tracking-tight text-[#FFFFFF] leading-[1.06]">
                  Thoughtful Representation for{' '}
                  <span className="italic font-medium text-[#A9D6C3]">Modern Home Moves.</span>
                </h1>

                <p className="text-base sm:text-lg text-[#E4ECE8] max-w-xl leading-[1.65]">
                  {SITE_CONFIG.subline} Direct one-on-one advisory built around clear pricing data, calm preparation, and attentive representation from first tour to closing table.
                </p>

                <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href="/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/contact', { focusTargetId: 'contact-page-name' });
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm sm:text-base font-semibold hover:bg-[#13382D] transition-colors whitespace-nowrap shrink-0"
                  >
                    Book a consultation
                  </a>
                  <a
                    href="/properties"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/properties');
                    }}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[46px] px-6 py-3 rounded-md border border-[#FFFFFF]/65 bg-[#0C1915]/40 text-[#FFFFFF] text-sm sm:text-base font-semibold hover:bg-[#FFFFFF]/12 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Browse properties</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#CBE3D8]">
                  <span className="font-semibold text-[#FFFFFF]">Markets:</span>
                  {LOCAL_AREAS.map((area, idx) => (
                    <span key={area.slug} className="inline-flex items-center gap-4">
                      <a
                        href="/properties"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/properties', {
                            searchPrefill: { mode: 'buy', locations: [area.name] },
                          });
                        }}
                        className="hover:text-[#FFFFFF] underline decoration-[#A9D6C3]/45 hover:decoration-[#FFFFFF] underline-offset-4 transition-colors"
                      >
                        {area.name}
                      </a>
                      {idx < LOCAL_AREAS.length - 1 && (
                        <span className="text-[#FFFFFF]/30" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              {/* Clean bottom-right architectural market anchor on desktop */}
              <div className="hidden lg:flex justify-end">
                <div className="rounded-lg border border-[#FFFFFF]/15 bg-[#0C1915]/75 backdrop-blur-md px-5 py-4 max-w-xs space-y-1.5">
                  <p className="font-serif text-lg font-semibold text-[#FFFFFF]">
                    Collin County Advisory
                  </p>
                  <p className="text-xs text-[#D6E2DC] leading-relaxed">
                    Private one-on-one buyer and seller representation across Plano, Frisco, Allen, and McKinney.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Search Strip + Section 2 Advisory Pillars on Soft Sage-Alabaster */}
      <section className="bg-[#EFF3F0] border-b border-[#DCE3DF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
          <SearchModule variant="home" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-[#D5DDD8]">
            {SITE_CONFIG.trustBarItems.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-3.5 lg:px-6 first:lg:pl-0 last:lg:pr-0"
              >
                <span className="w-10 h-10 rounded-lg border border-[#DCE3DF] bg-[#FFFFFF] flex items-center justify-center shrink-0 mt-0.5">
                  <TrustIcon type={item.icon} />
                </span>
                <div className="space-y-1">
                  <h2 className="font-sans text-sm sm:text-[15px] font-semibold text-[#111315] leading-snug">
                    {item.label}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-[#4F565E] leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3 — Featured Listings */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#1B4D3E]">Curated Inventory</p>
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315] leading-tight">
                Featured Listings
              </h2>
              <p className="text-base sm:text-lg text-[#4F565E]">
                Selected residential homes across Plano, Frisco, Allen, and McKinney.
              </p>
            </div>

            <a
              href="/properties"
              onClick={(e) => {
                e.preventDefault();
                navigate('/properties');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-2.5 rounded-md border border-[#111315] text-[#111315] text-sm font-semibold hover:bg-[#111315] hover:text-[#FFFFFF] transition-colors shrink-0"
            >
              <span>View all listings</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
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

          <ListingAlertsForm
            idPrefix="home-alerts"
            compact
            heading="Get new listings first"
            buttonLabel="Get alerts"
          />
        </FadeInSection>
      </section>

      {/* Section 4 — Asymmetric Editorial Services Showcase */}
      <section className="bg-[#EFF3F0] border-b border-[#DCE3DF] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#1B4D3E]">Independent Advisory</p>
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315] leading-tight">
                How {SITE_CONFIG.agentFirstName} Can Help
              </h2>
              <p className="text-base sm:text-lg text-[#4F565E]">
                Direct brokerage representation tailored to your timeline in North Texas.
              </p>
            </div>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault();
                navigate('/services');
              }}
              className="inline-flex items-center gap-2 min-h-[40px] text-sm font-semibold text-[#111315] hover:text-[#1B4D3E] underline underline-offset-4 transition-colors shrink-0"
            >
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.88fr_1.12fr] gap-6 lg:gap-8 items-stretch">
            {/* Left dark emerald feature anchor */}
            <div className="rounded-xl bg-[#0F241E] text-[#FFFFFF] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-5">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#FFFFFF]/12 bg-[#0D1A16]">
                  <SafeImage
                    src="/src/assets/images/dfw_west_plano_estate_1796157956612.jpg"
                    alt="Brick and limestone residential home in West Plano"
                    roundedClassName="rounded-none"
                    loading="lazy"
                    className="w-full h-full object-cover"
                    fallbackLabel={SITE_CONFIG.brandName}
                  />
                </div>
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#A9D6C3]">One Broker, Start to Finish</p>
                  <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#FFFFFF] leading-snug">
                    Focused representation without hand-offs.
                  </h3>
                  <p className="text-sm sm:text-[15px] text-[#D6E2DC] leading-relaxed">
                    Whether comparing neighborhoods for a purchase or preparing a residence for market, every strategy call, showing, and contract review stays directly with {SITE_CONFIG.agentFirstName}.
                  </p>
                </div>
              </div>

              <div>
                <a
                  href="/services"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/services');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm font-semibold hover:bg-[#163F33] transition-colors"
                >
                  <span>View full service guide</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right hairline-divided interactive service index */}
            <div className="bg-[#FFFFFF] border border-[#DCE3DF] rounded-xl divide-y divide-[#E2E5E3] flex flex-col justify-between shadow-[0_12px_32px_rgba(17,19,21,0.05)]">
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
                    className="group p-6 sm:p-7 flex items-start gap-5 hover:bg-[#F7FAF8] transition-colors first:rounded-t-xl last:rounded-b-xl"
                  >
                    <span className="font-serif text-2xl sm:text-3xl font-semibold text-[#1B4D3E] tabular-nums shrink-0 leading-none pt-1">
                      {service.number}
                    </span>

                    <div className="flex-1 space-y-1.5">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs font-semibold text-[#4F565E]">{service.title}</p>
                        <Icon className="w-4 h-4 text-[#1B4D3E] shrink-0" aria-hidden="true" />
                      </div>
                      <h3 className="font-serif text-[22px] font-semibold text-[#111315] group-hover:text-[#1B4D3E] transition-colors leading-snug">
                        {service.headline}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-[#4F565E] leading-relaxed">
                        {service.copy}
                      </p>
                    </div>

                    <ArrowRight
                      className="w-4 h-4 text-[#4F565E] group-hover:text-[#1B4D3E] group-hover:translate-x-0.5 transition-all shrink-0 mt-1"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Section 5 — Collin County Communities */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold text-[#1B4D3E]">Local Markets</p>
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315] leading-tight">
              Collin County Communities
            </h2>
            <p className="text-base sm:text-lg text-[#4F565E]">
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
                className="card-lift group relative aspect-[4/5] sm:aspect-[4/4] w-full overflow-hidden rounded-xl border border-[#E2E5E3] bg-[#111315] block shadow-[0_12px_32px_rgba(17,19,21,0.06)]"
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
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1A16]/90 via-[#0D1A16]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-1">
                  <h3 className="font-serif text-[22px] sm:text-2xl font-semibold text-[#FFFFFF]">
                    {area.name}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#FFFFFF]/90 group-hover:text-[#A9D6C3] transition-colors">
                    <span>Explore homes</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 6 — Meet Your Broker */}
      <section className="bg-[#EFF3F0] border-b border-[#DCE3DF] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-center max-w-5xl mx-auto">
            <div className="relative max-w-xs sm:max-w-sm mx-auto md:mx-0 w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xl border border-[#1B4D3E]/40"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#FFFFFF] border border-[#DCE3DF] shadow-[0_12px_32px_rgba(17,19,21,0.06)]">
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
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#1B4D3E]">
                  {SITE_CONFIG.agentTitle} · {SITE_CONFIG.brokerageName}
                </p>
                <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315] leading-tight">
                  Meet {SITE_CONFIG.agentName}
                </h2>
              </div>

              <p className="text-base sm:text-[17px] text-[#111315] leading-[1.65]">
                {SITE_CONFIG.about.teaserCopy}
              </p>

              <div className="pt-1">
                <a
                  href="/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/about');
                  }}
                  className="inline-flex items-center gap-2 min-h-[44px] text-sm sm:text-base font-semibold text-[#111315] hover:text-[#1B4D3E] underline underline-offset-4 transition-colors"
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
        <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-xl border border-[#E2E5E3] bg-[#EFF3F0] p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h2 className="font-serif text-2xl font-semibold text-[#111315]">Open Houses</h2>
                <p className="text-[#4F565E]">Next open house announced soon.</p>
              </div>
              <a
                href="/open-houses"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/open-houses');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm font-semibold hover:bg-[#13382D] transition-colors"
              >
                View schedule
              </a>
            </div>
          </div>
        </section>
      )}

      {SITE_CONFIG.reviews.length > 0 && (
        <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <h2 className="font-serif text-[28px] sm:text-4xl font-semibold text-[#111315]">
              Client Reviews
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SITE_CONFIG.reviews.slice(0, 3).map((review) => (
                <blockquote
                  key={review.id}
                  className="bg-[#FFFFFF] border border-[#E2E5E3] rounded-xl p-6 space-y-3"
                >
                  <p className="text-sm text-[#111315] leading-relaxed">“{review.text}”</p>
                  <footer className="text-xs font-semibold text-[#4F565E]">
                    {review.author} · {review.city}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Section 9 — Conversion Band (Forest-Obsidian Dark Band) */}
      <section className="bg-[#0D1A16] text-[#FFFFFF] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-10 lg:gap-14 items-start">
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#A9D6C3]">Private Consultation</p>
                <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#FFFFFF] leading-tight">
                  Let’s plan your next move.
                </h2>
                <p className="text-base sm:text-lg text-[#D6E2DC] leading-relaxed max-w-md">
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
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm sm:text-base font-semibold hover:bg-[#13382D] transition-colors whitespace-nowrap"
                >
                  Book a consultation
                </a>

                {hasPhone && (
                  <a
                    href={`tel:${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-md border border-[#FFFFFF]/25 text-[#FFFFFF] text-sm sm:text-base font-semibold hover:bg-[#FFFFFF]/10 transition-colors whitespace-nowrap"
                  >
                    <Phone className="w-4 h-4 text-[#A9D6C3]" aria-hidden="true" />
                    <span>Call {SITE_CONFIG.contact.phone}</span>
                  </a>
                )}
              </div>
            </div>

            <div className="text-[#111315]">
              <GeneralContactForm idPrefix="home-cta" />
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
