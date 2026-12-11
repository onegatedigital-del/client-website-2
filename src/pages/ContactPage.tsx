import { Building2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { GeneralContactForm } from '../components/forms/GeneralContactForm';

export function ContactPage() {
  const hasPhone = Boolean(SITE_CONFIG.contact.phone.trim());
  const hasEmail = Boolean(SITE_CONFIG.contact.email.trim());
  const hasOffice = Boolean(SITE_CONFIG.contact.officeAddress.trim());
  const hasHours = Boolean(SITE_CONFIG.contact.hours.trim());

  return (
    <section className="bg-[#FAF8F5] section-pad">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
          {/* Left column */}
          <div className="space-y-8">
            <div className="space-y-3">
              <h1 className="font-serif text-[36px] sm:text-5xl lg:text-[56px] font-semibold text-[#1B2A3A] leading-[1.1]">
                Contact
              </h1>
              <p className="text-lg sm:text-xl text-[#5B6573]">
                Start the conversation. No pressure.
              </p>
            </div>

            <div className="rounded-lg border border-[#E4DED3] bg-[#F1ECE4] p-6 space-y-5">
              <div className="space-y-1">
                <p className="font-serif text-lg font-semibold text-[#1B2A3A]">
                  {SITE_CONFIG.agentName}, {SITE_CONFIG.agentTitle}
                </p>
                <p className="text-sm text-[#5B6573]">
                  {SITE_CONFIG.brokerageName} · Plano, Frisco, Allen &amp; McKinney
                </p>
              </div>

              <div className="space-y-4 pt-3 border-t border-[#E4DED3]">
                <div className="flex items-start gap-3">
                  <Phone
                    className="w-4 h-4 text-[#8F6F40] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-[#1B2A3A]">Phone</p>
                    {hasPhone ? (
                      <a
                        href={`tel:${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`}
                        className="text-sm text-[#1F2A36] hover:text-[#8F6F40]"
                      >
                        {SITE_CONFIG.contact.phone}
                      </a>
                    ) : (
                      <p className="text-sm text-[#5B6573] min-h-[20px]" aria-label="Phone number empty" />
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail
                    className="w-4 h-4 text-[#8F6F40] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <p className="text-xs font-semibold text-[#1B2A3A]">Email</p>
                    {hasEmail ? (
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-sm text-[#1F2A36] hover:text-[#8F6F40]"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    ) : (
                      <p className="text-sm text-[#5B6573] min-h-[20px]" aria-label="Email address empty" />
                    )}
                  </div>
                </div>

                {hasOffice && (
                  <div className="flex items-start gap-3">
                    <Building2
                      className="w-4 h-4 text-[#8F6F40] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#1B2A3A]">Office</p>
                      <p className="text-sm text-[#1F2A36]">{SITE_CONFIG.contact.officeAddress}</p>
                    </div>
                  </div>
                )}

                {hasHours && (
                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#8F6F40] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#1B2A3A]">Hours</p>
                      <p className="text-sm text-[#1F2A36]">{SITE_CONFIG.contact.hours}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-3 border-t border-[#E4DED3] space-y-2 text-sm text-[#5B6573]">
                <p>
                  Send your message using the form and {SITE_CONFIG.agentFirstName} will reply
                  within one business day.
                </p>
                <div className="flex items-center gap-4 pt-1 text-xs font-semibold text-[#1B2A3A]">
                  <span>{SITE_CONFIG.legal.social.instagramLabel}</span>
                  <span>{SITE_CONFIG.legal.social.facebookLabel}</span>
                </div>
              </div>
            </div>

            {hasOffice && (
              <div className="rounded-lg border border-[#E4DED3] bg-[#FFFFFF] p-4 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#1B2A3A]">
                  <MapPin className="w-4 h-4 text-[#8F6F40]" aria-hidden="true" />
                  <span>Office Location</span>
                </div>
                <p className="text-sm text-[#5B6573]">{SITE_CONFIG.contact.officeAddress}</p>
              </div>
            )}
          </div>

          {/* Right column: Form 3 */}
          <div>
            <GeneralContactForm idPrefix="contact-page" />
          </div>
        </div>
      </div>
    </section>
  );
}
