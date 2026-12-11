import { useEffect, useState } from 'react';
import { Calendar, Phone, Search } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';

export function MobileStickyBar() {
  const { pathname, navigate } = useRouter();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      const threshold = pathname === '/' ? window.innerHeight * 0.72 : 160;
      setVisible(window.scrollY > threshold);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, [pathname]);

  if (!visible) return null;

  const hasPhone = Boolean(SITE_CONFIG.contact.phone.trim());

  return (
    <div
      role="navigation"
      aria-label="Quick Mobile Actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#1B2A3A] border-t border-[#2A3B50] px-4 py-1.5"
    >
      <div className={`grid gap-2.5 ${hasPhone ? 'grid-cols-3' : 'grid-cols-2'}`}>
        {hasPhone && (
          <a
            href={`tel:${SITE_CONFIG.contact.phone.replace(/\D/g, '')}`}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-md border border-[#FAF8F5]/40 text-[#FAF8F5] text-sm font-semibold hover:bg-[#FAF8F5]/10 transition-colors whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#B08D57]" aria-hidden="true" />
            <span>Call</span>
          </a>
        )}

        <a
          href="/properties"
          onClick={(e) => {
            e.preventDefault();
            navigate('/properties');
          }}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-md border border-[#FAF8F5]/40 text-[#FAF8F5] text-sm font-semibold hover:bg-[#FAF8F5]/10 transition-colors whitespace-nowrap"
        >
          <Search className="w-4 h-4 text-[#B08D57]" aria-hidden="true" />
          <span>Search</span>
        </a>

        <a
          href="/contact"
          onClick={(e) => {
            e.preventDefault();
            navigate('/contact', { focusTargetId: 'contact-page-name' });
          }}
          className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors whitespace-nowrap"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
          <span>Book</span>
        </a>
      </div>
    </div>
  );
}
