import { SITE_CONFIG } from '../data/siteConfig';

export function ReviewsPage() {
  const reviews = SITE_CONFIG.reviews;
  const gbpUrl = SITE_CONFIG.contact.googleBusinessProfileUrl;

  return (
    <div>
      <section className="bg-[#FFFFFF] border-b border-[#E2E5E3] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#1B4D3E]">
            Client Perspectives
          </p>
          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#111315]">
            Client Reviews
          </h1>
          <p className="text-base sm:text-lg text-[#4F565E]">
            Words from Collin County buyers and sellers who worked with {SITE_CONFIG.agentName}.
          </p>
        </div>
      </section>

      <section className="bg-[#F6F7F6] section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#FFFFFF] border border-[#E2E5E3] rounded-xl p-6 space-y-4 shadow-[0_12px_32px_rgba(17,19,21,0.06)]"
                >
                  <p className="text-[15px] text-[#111315] leading-relaxed">“{review.text}”</p>
                  <div className="pt-3 border-t border-[#E2E5E3] flex items-center justify-between text-xs text-[#4F565E]">
                    <span className="font-semibold text-[#111315]">
                      {review.author} · {review.city}
                    </span>
                    <span>{review.date}</span>
                  </div>
                </article>
              ))}
            </div>
          )}

          {gbpUrl && (
            <div>
              <a
                href={gbpUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm font-semibold hover:bg-[#13382D] transition-colors"
              >
                Leave a review
              </a>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
