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
      {/* Section 1 — Hero (paper background) */}
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-14 items-center">
            <div className="max-w-md mx-auto lg:mx-0 w-full">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-lg border border-[#E4DED3] bg-[#F1ECE4] shadow-[0_10px_30px_rgba(27,42,58,0.08)]">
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
                <p className="text-sm font-medium text-[#5B6573]">About</p>
                <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[58px] font-semibold text-[#1B2A3A] leading-[1.1]">
                  Hi, I’m {SITE_CONFIG.agentFirstName}.
                </h1>
              </div>

              <div className="space-y-1">
                <p className="text-xl font-semibold text-[#1B2A3A]">{SITE_CONFIG.agentName}</p>
                <p className="text-base text-[#5B6573]">
                  {SITE_CONFIG.agentTitle} · {SITE_CONFIG.brokerageName}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                {SITE_CONFIG.about.serviceTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-[#F1ECE4] border border-[#E4DED3] text-xs font-medium text-[#1B2A3A]"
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
                  className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm sm:text-base font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors"
                >
                  Book a consultation
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 — My story */}
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A]">
            My Story
          </h2>

          <div className="rounded-lg border border-[#E4DED3] bg-[#FFFFFF] p-6 sm:p-8 space-y-5 shadow-[0_10px_30px_rgba(27,42,58,0.08)]">
            {SITE_CONFIG.about.storyParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-base sm:text-[17px] text-[#1F2A36] leading-[1.7]">
                {paragraph}
              </p>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 3 — How I work (stone background) */}
      <section className="bg-[#F1ECE4] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A]">
              How I Work
            </h2>
            <p className="text-base text-[#5B6573]">
              A calm, steady process built around clear communication.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SITE_CONFIG.about.howIWork.map((step) => (
              <div
                key={step.number}
                className="bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 sm:p-8 space-y-3 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
              >
                <span className="font-serif text-4xl font-semibold text-[#B08D57] tabular-nums block">
                  {step.number}
                </span>
                <h3 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">
                  {step.title}
                </h3>
                <p className="text-[15px] text-[#5B6573] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </FadeInSection>
      </section>

      {/* Section 4 — Where I work */}
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#1B2A3A]">
              Where I Work
            </h2>
            <p className="text-base sm:text-lg text-[#5B6573]">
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
                className="card-lift group relative aspect-[4/4] w-full overflow-hidden rounded-lg border border-[#E4DED3] bg-[#1B2A3A] block shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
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
                  <h3 className="font-serif text-[22px] font-semibold text-[#FAF8F5]">
                    {area.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-[#FAF8F5]/90 group-hover:text-[#B08D57]">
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
      <section className="bg-[#F1ECE4] border-b border-[#E4DED3] section-pad">
        <FadeInSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="font-serif text-[28px] sm:text-4xl font-semibold text-[#1B2A3A]">
            Brokerage &amp; Credentials
          </h2>
          <div className="rounded-lg border border-[#E4DED3] bg-[#FFFFFF] p-6 sm:p-8 space-y-2 text-base text-[#1F2A36]">
            <p>
              <span className="font-semibold text-[#1B2A3A]">Brokerage:</span>{' '}
              {SITE_CONFIG.brokerageName}
            </p>
            {hasLicense && (
              <p>
                <span className="font-semibold text-[#1B2A3A]">License:</span> Texas Real Estate
                License #{SITE_CONFIG.legal.licenseNumber}
              </p>
            )}
          </div>
        </FadeInSection>
      </section>

      {/* Section 6 — CTA band (navy) */}
      <section className="bg-[#1B2A3A] text-[#FAF8F5] section-pad">
        <FadeInSection className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[40px] font-semibold text-[#FAF8F5]">
            Want to talk through your plans?
          </h2>
          <div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact', { focusTargetId: 'contact-page-name' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-7 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm sm:text-base font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors"
            >
              Book a consultation
            </a>
          </div>
        </FadeInSection>
      </section>
    </div>
  );
}
