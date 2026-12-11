import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Accordion, FaqItem } from '../components/Accordion';
import { FadeInSection } from '../components/FadeInSection';
import { SafeImage } from '../components/SafeImage';
import { BuyerConsultationForm } from '../components/forms/BuyerConsultationForm';
import { GeneralContactForm } from '../components/forms/GeneralContactForm';
import { SellerValuationForm } from '../components/forms/SellerValuationForm';
import { useRouter } from '../context/RouterContext';
import { LOCAL_AREAS } from '../data/areas';

const BUY_STEPS = [
  {
    number: '01',
    title: 'Define your needs',
    description:
      'Clarify your ideal Collin County cities, home layout, commute priorities, and timeline.',
  },
  {
    number: '02',
    title: 'Get pre-qualified',
    description:
      'Align your monthly budget and financing letter before touring so you can act with certainty.',
  },
  {
    number: '03',
    title: 'Tour and compare',
    description:
      'Walk through properties with practical context on neighborhood streets, condition, and value.',
  },
  {
    number: '04',
    title: 'Close with confidence',
    description:
      'Navigate inspections, option period terms, and closing logistics with steady communication.',
  },
];

const SELL_STEPS = [
  {
    number: '01',
    title: 'Plan and prepare',
    description:
      'Review high-impact touch-ups, staging priorities, and timing before photography.',
  },
  {
    number: '02',
    title: 'Price strategically',
    description:
      'Establish an asking price grounded in recent neighborhood sales and active competition.',
  },
  {
    number: '03',
    title: 'Market and show',
    description:
      'Present your property clearly across MLS and digital channels while managing showing schedules.',
  },
  {
    number: '04',
    title: 'Negotiate and close',
    description:
      'Compare offer terms, contingencies, and buyer timelines carefully through closing day.',
  },
];

const BUY_FAQS: FaqItem[] = [
  {
    question: 'How early should we start planning a home purchase in DFW?',
    answer:
      'Placeholder answer: Client-supplied guidance on ideal lead time for buyers in Plano, Frisco, Allen, and McKinney.',
  },
  {
    question: 'Do I need lender pre-approval before touring homes?',
    answer:
      'Placeholder answer: Client-supplied guidance on pre-qualification timing and local lender introductions.',
  },
  {
    question: 'Can you help if we are relocating from outside Texas?',
    answer:
      'Placeholder answer: Client-supplied guidance on virtual walkthroughs and neighborhood orientation.',
  },
  {
    question: 'How does the Texas option period protect buyers?',
    answer:
      'Placeholder answer: Client-supplied explanation of inspection timelines and contract terms in Texas.',
  },
];

const SELL_FAQS: FaqItem[] = [
  {
    question: 'How is a custom home valuation prepared?',
    answer:
      'Placeholder answer: Client-supplied details on comparable neighborhood sales and property condition.',
  },
  {
    question: 'What repairs or updates should I focus on before listing?',
    answer:
      'Placeholder answer: Client-supplied preparation checklist and staging recommendations.',
  },
  {
    question: 'How long does it typically take to prepare a home for market?',
    answer:
      'Placeholder answer: Client-supplied timeline from initial walkthrough to launch.',
  },
  {
    question: 'Can we coordinate selling our current home with buying the next?',
    answer:
      'Placeholder answer: Client-supplied overview of leasebacks, contingencies, and aligned closing dates.',
  },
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
      {/* Page header */}
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#1B2A3A] leading-tight">
            Services
          </h1>
          <p className="text-base sm:text-lg text-[#5B6573] max-w-2xl">
            Clear guidance for buying, selling, and understanding your local market.
          </p>
        </div>
      </section>

      {/* Sticky in-page menu */}
      <div className="sticky top-14 md:top-[64px] z-30 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E4DED3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          {/* Desktop horizontal bar */}
          <nav
            aria-label="Service sections"
            className="hidden md:flex items-center gap-6"
          >
            {(
              [
                { id: 'buy', label: 'Buy' },
                { id: 'sell', label: 'Sell' },
                { id: 'local-guidance', label: 'Local Guidance' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className={`min-h-[40px] px-3 py-1.5 text-sm font-semibold border-b-2 transition-colors cursor-pointer ${
                  activeTab === item.id
                    ? 'border-[#B08D57] text-[#1B2A3A]'
                    : 'border-transparent text-[#5B6573] hover:text-[#1B2A3A]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile segmented control */}
          <div className="grid grid-cols-3 gap-1 p-1 rounded-md bg-[#F1ECE4] md:hidden">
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
                    ? 'bg-[#1B2A3A] text-[#FAF8F5]'
                    : 'text-[#5B6573]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Section #buy (paper) */}
      <section
        id="buy"
        className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad scroll-mt-28"
      >
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A]">
                Buying a home in DFW
              </h2>
              <p className="text-base text-[#5B6573]">
                Four structured steps from initial wish list to closing table.
              </p>
            </div>
            <a
              href="/properties"
              onClick={(e) => {
                e.preventDefault();
                navigate('/properties');
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-[#1B2A3A] text-[#1B2A3A] text-sm font-semibold hover:bg-[#1B2A3A] hover:text-[#FAF8F5] transition-colors shrink-0"
            >
              <span>Start your home search</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {BUY_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 space-y-3 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
              >
                <span className="font-serif text-3xl font-semibold text-[#B08D57] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5B6573] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl space-y-4">
            <h3 className="font-serif text-[22px] sm:text-2xl font-semibold text-[#1B2A3A]">
              Buyer consultation
            </h3>
            <BuyerConsultationForm initialArea={searchFilters.locations[0]} />
          </div>

          <div className="max-w-4xl">
            <Accordion items={BUY_FAQS} heading="Buyer Questions" />
          </div>
        </FadeInSection>
      </section>

      {/* Section #sell (stone) */}
      <section
        id="sell"
        className="bg-[#F1ECE4] border-b border-[#E4DED3] section-pad scroll-mt-28"
      >
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A]">
                Selling your home
              </h2>
              <p className="text-base text-[#5B6573]">
                Preparation, pricing clarity, and calm representation from launch to closing.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('home-valuation');
                el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors shrink-0 cursor-pointer"
            >
              <span>Get your home value</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SELL_STEPS.map((step) => (
              <div
                key={step.number}
                className="bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 space-y-3 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
              >
                <span className="font-serif text-3xl font-semibold text-[#B08D57] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">
                  {step.title}
                </h3>
                <p className="text-sm text-[#5B6573] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div id="home-valuation" className="max-w-4xl space-y-4 scroll-mt-28">
            <h3 className="font-serif text-[22px] sm:text-2xl font-semibold text-[#1B2A3A]">
              Home valuation request
            </h3>
            <SellerValuationForm initialLocation={searchFilters.locations[0]} />
          </div>

          <div className="max-w-4xl">
            <Accordion items={SELL_FAQS} heading="Seller Questions" />
          </div>
        </FadeInSection>
      </section>

      {/* Section #local-guidance (paper) */}
      <section
        id="local-guidance"
        className="bg-[#FAF8F5] section-pad scroll-mt-28"
      >
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A]">
              Local guidance across Collin County
            </h2>
            <p className="text-base text-[#5B6573]">
              Compare communities side by side before narrowing down your home search.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {LOCAL_AREAS.map((area) => (
              <article
                key={area.slug}
                className="card-lift bg-[#FFFFFF] border border-[#E4DED3] rounded-lg overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1ECE4]">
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
                    <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">
                      {area.name}
                    </h3>
                    <p className="text-sm text-[#5B6573] leading-relaxed">{area.guidanceNote}</p>
                  </div>
                  <a
                    href="/properties"
                    onClick={(e) => {
                      e.preventDefault();
                      navigate('/properties', {
                        searchPrefill: { mode: 'buy', locations: [area.name] },
                      });
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-semibold text-[#1B2A3A] hover:text-[#8F6F40] transition-colors"
                  >
                    <span>See homes</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="max-w-4xl space-y-4">
            <h3 className="font-serif text-[22px] sm:text-2xl font-semibold text-[#1B2A3A]">
              Ask about Collin County neighborhoods
            </h3>
            <GeneralContactForm
              idPrefix="services-guidance"
              defaultInterest="Local guidance"
            />
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
