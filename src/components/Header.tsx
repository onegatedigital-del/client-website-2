import { useEffect, useState } from 'react';
import { KeyRound, Menu, X } from 'lucide-react';
import { useRouter } from '../context/RouterContext';
import { SITE_CONFIG } from '../data/siteConfig';

export function Header() {
  const { pathname, navigate } = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Properties', path: '/properties' },
    ...(SITE_CONFIG.features.enableOpenHouses
      ? [{ label: 'Open Houses', path: '/open-houses' }]
      : []),
    ...(SITE_CONFIG.reviews.length > 0 ? [{ label: 'Reviews', path: '/reviews' }] : []),
    { label: 'Contact', path: '/contact' },
  ];

  const handleLinkClick = (path: string) => {
    setMobileMenuOpen(false);
    navigate(path);
  };

  const handleBookClick = () => {
    setMobileMenuOpen(false);
    navigate('/contact', { focusTargetId: 'contact-page-name' });
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 bg-[#FFFFFF]/95 backdrop-blur-md border-b border-[#E2E5E3] transition-all duration-200 ${
          scrolled ? 'h-14 md:h-[64px]' : 'h-[60px] md:h-[74px]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-8">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="inline-flex items-center gap-2.5 text-[#111315] whitespace-nowrap shrink-0 group"
          >
            <span className="w-8 h-8 rounded-md bg-[#111315] flex items-center justify-center text-[#FFFFFF] transition-colors group-hover:bg-[#1B4D3E]">
              <KeyRound className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="font-serif text-xl sm:text-[22px] font-semibold tracking-tight whitespace-nowrap shrink-0">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-6 xl:gap-8"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`relative py-2 text-[15px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#111315] after:absolute after:left-0 after:right-0 after:bottom-1 after:h-[2px] after:bg-[#1B4D3E]'
                      : 'text-[#4F565E] hover:text-[#111315]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handleBookClick}
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-sm font-semibold hover:bg-[#13382D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a consultation
            </button>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-fullscreen-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#E2E5E3] bg-[#FFFFFF] text-[#111315] hover:bg-[#F6F7F6] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {mobileMenuOpen && (
        <div
          id="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
          className="lg:hidden fixed inset-0 z-50 bg-[#FFFFFF] flex flex-col justify-between px-4 py-4 overflow-y-auto"
        >
          <div className="flex items-center justify-between h-12 border-b border-[#E2E5E3] pb-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="inline-flex items-center gap-2.5 text-[#111315]"
            >
              <span className="w-8 h-8 rounded-md bg-[#111315] flex items-center justify-center text-[#FFFFFF]">
                <KeyRound className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="font-serif text-xl font-semibold">{SITE_CONFIG.brandName}</span>
            </a>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#E2E5E3] bg-[#F6F7F6] text-[#111315] cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile Navigation" className="py-6 flex flex-col space-y-2 flex-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`flex items-center min-h-[48px] px-4 rounded-lg text-lg font-medium transition-colors ${
                    isActive
                      ? 'bg-[#EBF3F0] text-[#1B4D3E] font-semibold'
                      : 'text-[#111315] hover:bg-[#F6F7F6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#E2E5E3] pb-2">
            <button
              type="button"
              onClick={handleBookClick}
              className="w-full min-h-[48px] px-6 py-3 rounded-md bg-[#1B4D3E] text-[#FFFFFF] text-base font-semibold hover:bg-[#13382D] transition-colors cursor-pointer"
            >
              Book a consultation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
