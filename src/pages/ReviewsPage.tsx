import { SITE_CONFIG } from '../data/siteConfig';

export function ReviewsPage() {
  const reviews = SITE_CONFIG.reviews;
  const gbpUrl = SITE_CONFIG.contact.googleBusinessProfileUrl;

  return (
    <div>
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#1B2A3A]">
            Client Reviews
          </h1>
          <p className="text-base sm:text-lg text-[#5B6573]">
            Words from DFW buyers and sellers who worked with {SITE_CONFIG.agentName}.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F5] section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          {reviews.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {reviews.map((review) => (
                <article
                  key={review.id}
                  className="bg-[#FFFFFF] border border-[#E4DED3] rounded-lg p-6 space-y-4 shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
                >
                  <p className="text-[15px] text-[#1F2A36] leading-relaxed">“{review.text}”</p>
                  <div className="pt-3 border-t border-[#E4DED3] flex items-center justify-between text-xs text-[#5B6573]">
                    <span className="font-semibold text-[#1B2A3A]">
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
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors"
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
