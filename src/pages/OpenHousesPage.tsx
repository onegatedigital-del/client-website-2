import { Calendar, Clock, MapPin } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { OpenHouseItem, SITE_CONFIG } from '../data/siteConfig';
import { SafeImage } from '../components/SafeImage';
import { ListingAlertsForm } from '../components/forms/ListingAlertsForm';

function downloadIcs(item: OpenHouseItem) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Oak & Key//Open House//EN',
    'BEGIN:VEVENT',
    `UID:${item.id}@oakandkey`,
    `SUMMARY:Open House - ${item.address}, ${item.city}`,
    `LOCATION:${item.address}, ${item.city}, TX`,
    `DESCRIPTION:Open house hosted by ${SITE_CONFIG.agentName}, ${SITE_CONFIG.brokerageName} (${item.date} ${item.startTime} - ${item.endTime})`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `open-house-${item.id}.ics`;
  link.click();
  URL.revokeObjectURL(url);
}

export function OpenHousesPage() {
  const { navigate } = useRouter();
  const openHouses = SITE_CONFIG.openHouses;

  return (
    <div>
      <section className="bg-[#FAF8F5] border-b border-[#E4DED3] py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#1B2A3A]">
            Open Houses
          </h1>
          <p className="text-base sm:text-lg text-[#5B6573]">
            Upcoming open houses across DFW.
          </p>
        </div>
      </section>

      <section className="bg-[#FAF8F5] section-pad">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {openHouses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {openHouses.map((oh) => (
                <article
                  key={oh.id}
                  className="card-lift bg-[#FFFFFF] border border-[#E4DED3] rounded-lg overflow-hidden flex flex-col shadow-[0_10px_30px_rgba(27,42,58,0.08)]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1ECE4]">
                    <SafeImage
                      src={oh.imageUrl}
                      alt={oh.imageAlt}
                      roundedClassName="rounded-none"
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-2">
                      <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8F6F40]">
                        <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{oh.date}</span>
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-sm text-[#5B6573] ml-3">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>
                          {oh.startTime} – {oh.endTime}
                        </span>
                      </p>
                      <h2 className="font-serif text-[22px] font-semibold text-[#1B2A3A]">
                        {oh.address}
                      </h2>
                      <p className="inline-flex items-center gap-1.5 text-sm text-[#5B6573]">
                        <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{oh.city}</span>
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E4DED3] flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => downloadIcs(oh)}
                        className="min-h-[44px] px-4 py-2 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
                      >
                        Add to calendar
                      </button>
                      <a
                        href="/properties"
                        onClick={(e) => {
                          e.preventDefault();
                          navigate('/properties', {
                            searchPrefill: { mode: 'buy', locations: [oh.city] },
                          });
                        }}
                        className="min-h-[44px] inline-flex items-center text-sm font-semibold text-[#1B2A3A] hover:text-[#8F6F40]"
                      >
                        View details
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="space-y-8 max-w-3xl">
              <div className="rounded-lg border border-[#E4DED3] bg-[#F1ECE4] p-6 sm:p-8 space-y-2">
                <h2 className="font-serif text-2xl font-semibold text-[#1B2A3A]">
                  Next open house announced soon
                </h2>
                <p className="text-base text-[#5B6573]">
                  Sign up below to receive email updates when new open houses are scheduled.
                </p>
              </div>
              <ListingAlertsForm idPrefix="open-houses-alerts" />
            </div>
          )}

          <div className="pt-4">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                navigate('/contact', { focusTargetId: 'contact-page-name' });
              }}
              className="w-full sm:w-auto inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-md border border-[#1B2A3A] text-[#1B2A3A] text-sm font-semibold hover:bg-[#1B2A3A] hover:text-[#FAF8F5] transition-colors"
            >
              Missed one? Book a private tour
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
