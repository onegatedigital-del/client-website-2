import { ArrowRight } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { LOCAL_AREAS } from '../data/areas';
import { SITE_CONFIG } from '../data/siteConfig';
import { FadeInSection } from '../components/FadeInSection';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { navigate } = useRouter();
  const hasLicense = Boolean(SITE_CONFIG.legal.licenseNumber.trim());

  return (
    <div>
      {/* Section 1 — Hero */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-center">
            <div className="relative max-w-md mx-auto lg:mx-0 w-full">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xl border border-[#1B4D3E]/35"
              />
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-[#E2E5E3] bg-[#F6F7F6] shadow-[0_12px_32px_rgba(17,19,21,0.06)]">
                <SafeImage
                  src={SITE_CONFIG.headshotUrl}
                  alt={SITE_CONFIG.headshotAlt}
                  roundedClassName="rounded-none"
                  loading="eager"
                  className="w-full h-full object-cover object-top"
                  fallbackLabel={SITE_CONFIG.agentName}
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
                  Independent Broker Profile
                </p>
                <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#111315] leading-[1.08]">
                  Hi, I’m {SITE_CONFIG.agentFirstName}.
                </h1>
              </div>

              <div className="space-y-1">
                <p className="text-xl font-semibold text-[#111315]">{SITE_CONFIG.agentName}</p>
                <p className="text-base text-[#4F565E]">
                  {SITE_CONFIG.agentTitle} · {SITE_CONFIG.brokerageName}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SITE_CONFIG.about.serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1.5 rounded-md bg-[#F6F7F6] border border-[#E2E5E3] text-xs font-semibold text-[#111315]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('/contact', { focusTargetId: 'contact-page-name' });
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm sm:text-base font-semibold hover:bg-[#13382D] transition-colors"
                >
                  Book a consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — My story */}
      <section className="bg-[#F6F7F6] border-b border-[#E2E5E3] section-pad">
        <FadeInSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
              Practice &amp; Approach
            </p>
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315]">
              My Story
            </h2>
          </div>

          <div className="rounded-xl border border-[#E2E5E3] bg-[#FFFFFF] p-6 sm:p-8 space-y-5 shadow-[0_12px_32px_rgba(17,19,21,0.06)]">
            {SITE_CONFIG.about.storyParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base sm:text-[17px] text-[#111315] leading-[1.7]">
                {paragraph}
              </p>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 3 — How I work */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
              Working Together
            </p>
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315]">
              How I Work
            </h2>
            <p className="text-base text-[#4F565E]">
              A calm, steady process built around direct communication and realistic numbers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.about.howIWork.map((step) => (
              <div
                key={step.number}
                className="bg-[#F6F7F6] border border-[#E2E5E3] rounded-xl p-6 sm:p-8 space-y-3"
              >
                <span className="font-serif text-4xl font-semibold text-[#1B4D3E] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-serif text-[22px] font-semibold text-[#111315]">
                  {step.title}
                </h3>
                <p className="text-[15px] text-[#4F565E] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 4 — Where I work */}
      <section className="bg-[#F6F7F6] border-b border-[#E2E5E3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
              Local Coverage
            </p>
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#111315]">
              Where I Work
            </h2>
            <p className="text-base sm:text-lg text-[#4F565E]">
              Serving Collin County and nearby North Texas communities.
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
                className="card-lift group relative aspect-[4/4] w-full overflow-hidden rounded-xl border border-[#E2E5E3] bg-[#111315] block shadow-[0_12px_32px_rgba(17,19,21,0.06)]"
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
                  className="absolute inset-0 bg-gradient-to-t from-[#111315]/88 via-[#111315]/25 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 space-y-1">
                  <h3 className="font-serif text-[22px] font-semibold text-[#FFFFFF]">
                    {area.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#FFFFFF]/90 group-hover:text-[#A9D6C3]">
                    <span>Explore homes</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 5 — Credentials */}
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] section-pad">
        <FadeInSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="font-serif text-[28px] sm:text-4xl font-semibold text-[#111315]">
            Brokerage &amp; Credentials
          </h2>
          <div className="rounded-xl border border-[#E2E5E3] bg-[#F6F7F6] p-6 sm:p-8 space-y-2 text-base text-[#111315]">
            <p>
              <span className="font-semibold text-[#111315]">Brokerage:</span>{' '}
              {SITE_CONFIG.brokerageName}
            </p>
            {hasLicense && (
              <p>
                <span className="font-semibold text-[#111315]">License:</span> Texas Real Estate
                License #{SITE_CONFIG.legal.licenseNumber}
              </p>
            )}
          </div>
        </FadeInSection>
      </section>

      {/* Section 6 — CTA band */}
      <section className="bg-[#111315] text-[#FFFFFF] section-pad">
        <FadeInSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#FFFFFF]">
            Want to talk through your plans?
          </h2>
          <div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact', { focusTargetId: 'contact-page-name' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm sm:text-base font-semibold hover:bg-[#13382D] transition-colors"
            >
              Book a consultation
            </a>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
