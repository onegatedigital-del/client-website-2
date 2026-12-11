import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { Accordion, FaqItem } from '../components/Accordion';
import { FadeInSection } from '../components/FadeInSection';
import { SafeImage } from '../components/SafeImage';
import { BuyerConsultationForm } from '../components/forms/BuyerConsultationForm';
import { GeneralContactForm } from '../components/forms/GeneralContactForm';
import { SellerValuationForm } from '../components/forms/SellerValuationForm';
import { useRouter } from '../context/RouterContext';
import { LOCAL_AREAS } from '../data/areas';
import { SITE_CONFIG } from '../data/siteConfig';

const BUY_STEPS = [
  {
    number: '01',
    title: 'Define your criteria',
    description:
      'Clarify your target Collin County neighborhoods, floor plan priorities, commute routes, and move timeline.',
  },
  {
    number: '02',
    title: 'Align financing early',
    description:
      'Review monthly comfort ranges and establish pre-approval so you are ready when the right residence arrives.',
  },
  {
    number: '03',
    title: 'Tour with local context',
    description:
      'Walk properties alongside direct analysis of street placement, condition, comparable sales, and resale appeal.',
  },
  {
    number: '04',
    title: 'Negotiate & close cleanly',
    description:
      'Structure competitive offer terms, coordinate thorough inspections, and manage option-period milestones to closing.',
  },
];

const SELL_STEPS = [
  {
    number: '01',
    title: 'Prepare & stage purposefully',
    description:
      'Focus only on high-return cosmetic touch-ups, lighting balance, and presentation before photography.',
  },
  {
    number: '02',
    title: 'Price with neighborhood data',
    description:
      'Anchor your asking price in recent micro-market sales, competing active homes, and buyer demand.',
  },
  {
    number: '03',
    title: 'Launch with editorial media',
    description:
      'Present your residence cleanly across MLS and digital channels with coordinated private showing windows.',
  },
  {
    number: '04',
    title: 'Protect terms through closing',
    description:
      'Evaluate buyer financing strength, contingencies, inspection requests, and closing schedules side by side.',
  },
];

const AREA_HIGHLIGHTS: Record<string, string> = {
  plano: 'Established trees · Legacy corridors',
  frisco: 'Master-planned · Growing amenities',
  allen: 'Connected greenbelts · Family enclaves',
  mckinney: 'Historic square · Architectural variety',
};

const BUY_FAQS: FaqItem[] = [
  {
    question: 'How early should we start planning a home purchase in DFW?',
    answer:
      'Starting two to four months before your target move gives you time to compare neighborhoods, review recent sales, and line up financing without rushing.',
  },
  {
    question: 'Do I need lender pre-approval before touring homes?',
    answer:
      'Having a pre-approval in hand before making an offer strengthens your position. You can begin initial neighborhood tours anytime while finalizing lender details.',
  },
  {
    question: 'Can you help if we are relocating from outside Texas?',
    answer:
      'Yes. We coordinate video walkthroughs, neighborhood comparisons, and efficient multi-property tour schedules aligned to your travel dates.',
  },
  {
    question: 'How does the Texas option period protect buyers?',
    answer:
      'The option period is a negotiated window after contract execution that lets buyers complete inspections and review disclosures with unrestricted termination rights.',
  },
];

const SELL_FAQS: FaqItem[] = [
  {
    question: 'How is a custom home valuation prepared?',
    answer:
      'Every valuation blends recent neighborhood comparable sales, current competing inventory, lot placement, and your property’s condition and upgrades.',
  },
  {
    question: 'What repairs or updates should I focus on before listing?',
    answer:
      'We focus on clean visual presentation—paint touch-ups, lighting consistency, curb appeal, and deferred maintenance—before investing in major renovations.',
  },
  {
    question: 'How long does it typically take to prepare a home for market?',
    answer:
      'Most sellers go from initial walkthrough and pricing review to photography and MLS launch within two to three weeks.',
  },
  {
    question: 'Can we coordinate selling our current home with buying the next?',
    answer:
      'Yes. We structure timelines, temporary leasebacks, and aligned closing dates so your transition between homes stays predictable.',
  },
];

const BRIEFING_POINTS = [
  'Neighborhood school feeder patterns & boundary lines',
  'Property taxes, HOA dues, MUD/PID assessment checks',
  'Street-level resale trends & upcoming nearby development',
  'Commute corridors across Plano, Frisco, Allen & McKinney',
];

export function ServicesPage() {
  const { navigate, searchFilters } = useRouter();
  const [activeTab, setActiveTab] = useState<'buy' | 'sell' | 'local-guidance'>('buy');

  const scrollToSection = (id: 'buy' | 'sell' | 'local-guidance') => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div>
      {/* Section 1 — Atmospheric Architectural Services Hero */}
      <section className="bg-[#0D1A16] text-[#FFFFFF] border-b border-[#1D322B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-12 items-stretch">
            <div className="flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-medium text-[#A9D6C3]">
                  Independent Brokerage Services · {SITE_CONFIG.agentName}
                </p>
                <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[54px] font-semibold text-[#FFFFFF] leading-[1.06]">
                  Strategic Guidance for Every Stage of Your Move.
                </h1>
                <p className="text-base sm:text-lg text-[#D6E2DC] max-w-xl leading-[1.65]">
                  Whether you are purchasing a home, preparing a listing for market, or comparing North Texas communities, every step is guided directly by your broker.
                </p>
              </div>

              {/* 3 Interactive Jump Cards inside Hero */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  [
                    { id: 'buy', num: '01', title: 'Buy a Home', sub: 'Representation & touring' },
                    { id: 'sell', num: '02', title: 'Sell a Property', sub: 'Pricing & valuation' },
                    {
                      id: 'local-guidance',
                      num: '03',
                      title: 'Local Guidance',
                      sub: 'Collin County insight',
                    },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className="text-left rounded-lg border border-[#FFFFFF]/15 bg-[#132620]/80 hover:bg-[#1B4D3E]/55 hover:border-[#A9D6C3]/50 p-4 transition-colors cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between text-xs text-[#A9D6C3] font-semibold tabular-nums">
                      <span>{item.num}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </div>
                    <p className="font-serif text-lg font-semibold text-[#FFFFFF] leading-snug">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#D6E2DC]">{item.sub}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#FFFFFF]/15 bg-[#132620] min-h-[260px] lg:h-full">
              <div className="w-full h-full relative">
                <SafeImage
                  src="/src/assets/images/dfw_west_plano_estate_1796157956612.jpg"
                  alt="Residential brick and stone home in West Plano, Collin County"
                  roundedClassName="rounded-none"
                  loading="eager"
                  className="w-full h-full object-cover"
                  fallbackLabel="Collin County Residential Advisory"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D1A16]/75 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-[#FFFFFF]">
                  <span className="font-semibold">Plano · Frisco · Allen · McKinney</span>
                  <span className="text-[#A9D6C3]">{SITE_CONFIG.brokerageName}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sticky In-Page Service Navigation */}
      <div className="sticky top-14 md:top-[64px] z-30 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E5E3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          <nav
            aria-label="Service sections"
            className="hidden md:flex items-center gap-6"
          >
            {(
              [
                { id: 'buy', label: '01. Buy Representation' },
                { id: 'sell', label: '02. Sell & Valuation' },
                { id: 'local-guidance', label: '03. Local Guidance' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`min-h-[40px] px-2 py-1.5 text-sm font-semibold border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeTab === item.id
                    ? 'border-[#1B4D3E] text-[#111315]'
                    : 'border-transparent text-[#4F565E] hover:text-[#111315]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              navigate('/contact', { focusTargetId: 'contact-page-name' });
            }}
            className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] hover:text-[#111315] whitespace-nowrap shrink-0"
          >
            <span>Book a consultation</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>

          <div className="grid grid-cols-3 gap-1 p-1 rounded-md bg-[#EFF3F0] w-full md:hidden">
            {(
              [
                { id: 'buy', label: 'Buy' },
                { id: 'sell', label: 'Sell' },
                { id: 'local-guidance', label: 'Guidance' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`min-h-[40px] px-2 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-[#111315] text-[#FFFFFF]'
                    : 'text-[#4F565E]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section #buy — Editorial Roadmap + Sticky Buyer Plan Form */}
      <section
        id="buy"
        className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad scroll-mt-28"
      >
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E5E3]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#1B4D3E]">01. Buyer Representation</p>
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[42px] font-semibold text-[#111315] leading-tight">
                Buying a home in DFW
              </h2>
              <p className="text-base text-[#4F565E]">
                Four deliberate stages from clarifying your search criteria to closing day.
              </p>
            </div>
            <a
              href="/properties"
              onClick={(e) => {
                e.preventDefault();
                navigate('/properties');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-[#111315] text-[#111315] text-sm font-semibold hover:bg-[#111315] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Browse properties</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.02fr_0.98fr] gap-10 lg:gap-12 items-start">
            {/* Left — Property Photo + Hairline Roadmap + Buyer FAQs */}
            <div className="space-y-8">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E2E5E3] bg-[#EFF3F0]">
                <SafeImage
                  src="/src/assets/images/dfw_mckinney_stone_home_1796157958087.jpg"
                  alt="Stone and timber residential facade in McKinney"
                  roundedClassName="rounded-none"
                  loading="lazy"
                  className="w-full h-full object-cover"
                  fallbackLabel="Collin County Homes"
                />
              </div>

              <div className="rounded-xl border border-[#E2E5E3] bg-[#EFF3F0] divide-y divide-[#DCE3DF]">
                {BUY_STEPS.map((step) => (
                  <div key={step.number} className="p-5 sm:p-6 flex items-start gap-4">
                    <span className="font-serif text-2xl font-semibold text-[#1B4D3E] tabular-nums shrink-0 leading-none pt-0.5">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-serif text-[20px] font-semibold text-[#111315]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#4F565E] leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Accordion items={BUY_FAQS} heading="Buyer Questions" />
            </div>

            {/* Right — Sticky Buyer Consultation Planner */}
            <div className="lg:sticky lg:top-32 space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1B4D3E]">3-Step Buyer Planner</p>
                <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#111315]">
                  Start your buyer consultation
                </h3>
                <p className="text-sm text-[#4F565E]">
                  Share your preferences so {SITE_CONFIG.agentFirstName} can prepare relevant comparable listings and neighborhood notes.
                </p>
              </div>
              <BuyerConsultationForm initialArea={searchFilters.locations[0]} />
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Section #sell — Sage-Alabaster Editorial Pricing & Valuation Split */}
      <section
        id="sell"
        className="bg-[#EFF3F0] border-b border-[#DCE3DF] section-pad scroll-mt-28"
      >
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#DCE3DF]">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold text-[#1B4D3E]">02. Seller Strategy &amp; Valuation</p>
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[42px] font-semibold text-[#111315] leading-tight">
                Selling your home
              </h2>
              <p className="text-base text-[#4F565E]">
                Preparation, pricing discipline, and calm contract representation from launch to closing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('home-valuation');
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm font-semibold hover:bg-[#13382D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Request home value</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[0.98fr_1.02fr] gap-10 lg:gap-12 items-start">
            {/* Left — Home Valuation Form */}
            <div id="home-valuation" className="lg:sticky lg:top-32 space-y-4 scroll-mt-28 order-2 lg:order-1">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#1B4D3E]">Comparable Market Review</p>
                <h3 className="font-serif text-2xl sm:text-[28px] font-semibold text-[#111315]">
                  Home valuation request
                </h3>
                <p className="text-sm text-[#4F565E]">
                  Receive a custom analysis based on recent closed sales and active inventory near your street.
                </p>
              </div>
              <SellerValuationForm initialLocation={searchFilters.locations[0]} />
            </div>

            {/* Right — Architectural Showcase + 4-Step Selling Roadmap + Seller FAQs */}
            <div className="space-y-8 order-1 lg:order-2">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#DCE3DF] bg-[#FFFFFF]">
                <SafeImage
                  src={SITE_CONFIG.heroImageUrl}
                  alt={SITE_CONFIG.heroImageAlt}
                  roundedClassName="rounded-none"
                  loading="lazy"
                  className="w-full h-full object-cover"
                  fallbackLabel="Listing Presentation"
                />
              </div>

              <div className="rounded-xl border border-[#DCE3DF] bg-[#FFFFFF] divide-y divide-[#E2E5E3] shadow-[0_12px_32px_rgba(17,19,21,0.05)]">
                {SELL_STEPS.map((step) => (
                  <div key={step.number} className="p-5 sm:p-6 flex items-start gap-4">
                    <span className="font-serif text-2xl font-semibold text-[#1B4D3E] tabular-nums shrink-0 leading-none pt-0.5">
                      {step.number}
                    </span>
                    <div className="space-y-1">
                      <h3 className="font-serif text-[20px] font-semibold text-[#111315]">
                        {step.title}
                      </h3>
                      <p className="text-sm text-[#4F565E] leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Accordion items={SELL_FAQS} heading="Seller Questions" />
            </div>
          </div>
        </FadeInSection>
      </section>

      {/* Section #local-guidance — Collin County Neighborhood Guide + Direct Advisory */}
      <section
        id="local-guidance"
        className="bg-[#FFFFFF] section-pad scroll-mt-28"
      >
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-2xl pb-4 border-b border-[#E2E5E3]">
            <p className="text-xs font-semibold text-[#1B4D3E]">03. Neighborhood Insight</p>
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[42px] font-semibold text-[#111315] leading-tight">
              Local guidance across Collin County
            </h2>
            <p className="text-base text-[#4F565E]">
              Compare communities side by side before narrowing down your home search.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOCAL_AREAS.map((area) => (
              <article
                key={area.slug}
                className="card-lift bg-[#FFFFFF] border border-[#E2E5E3] rounded-xl overflow-hidden flex flex-col shadow-[0_12px_32px_rgba(17,19,21,0.05)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#EFF3F0]">
                  <SafeImage
                    src={area.imageUrl}
                    alt={area.imageAlt}
                    roundedClassName="rounded-none"
                    loading="lazy"
                    className="w-full h-full object-cover"
                    fallbackLabel={area.name}
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#1B4D3E]">
                      {AREA_HIGHLIGHTS[area.slug] || 'Collin County'}
                    </p>
                    <h3 className="font-serif text-[22px] font-semibold text-[#111315]">
                      {area.name}
                    </h3>
                    <p className="text-sm text-[#4F565E] leading-relaxed">{area.guidanceNote}</p>
                  </div>
                  <a
                    href="/properties"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/properties', {
                        searchPrefill: { mode: 'buy', locations: [area.name] },
                      });
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#1B4D3E] hover:text-[#111315] transition-colors"
                  >
                    <span>Explore {area.name} homes</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Balanced 2-Column Direct Neighborhood Briefing + Contact Form */}
          <div className="grid grid-cols-1 lg:grid-cols-[0.82fr_1.18fr] gap-8 lg:gap-12 items-stretch pt-4">
            <aside className="rounded-xl bg-[#0D1A16] text-[#FFFFFF] p-7 sm:p-9 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <p className="text-xs font-semibold text-[#A9D6C3]">1-on-1 Market Briefing</p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FFFFFF] leading-snug">
                  Ask about Collin County neighborhoods.
                </h3>
                <p className="text-sm sm:text-[15px] text-[#D6E2DC] leading-relaxed">
                  Relocating or comparing multiple cities? Request a concise 20-minute briefing tailored to your commute, budget, and preferred home style.
                </p>

                <ul className="pt-3 divide-y divide-[#FFFFFF]/12 border-t border-[#FFFFFF]/12 text-sm text-[#E4ECE8]">
                  {BRIEFING_POINTS.map((point) => (
                    <li key={point} className="py-3 flex items-start gap-2.5">
                      <Check
                        className="w-4 h-4 text-[#A9D6C3] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs text-[#A9B1B9] border-t border-[#FFFFFF]/12 pt-4">
                Direct response from {SITE_CONFIG.agentName} · {SITE_CONFIG.brokerageName}
              </p>
            </aside>

            <div>
              <GeneralContactForm
                idPrefix="services-guidance"
                defaultInterest="Local guidance"
              />
            </div>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
