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
        className={`sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-sm border-b border-[#E4DED3] transition-all duration-200 ${
          scrolled ? 'h-14 md:h-[64px]' : 'h-[60px] md:h-[76px]'
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 lg:gap-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/');
            }}
            className="inline-flex items-center gap-2.5 text-[#1B2A3A] whitespace-nowrap shrink-0 group"
          >
            <span className="w-8 h-8 rounded-md border border-[#B08D57]/60 bg-[#F1ECE4] flex items-center justify-center text-[#1B2A3A] transition-colors group-hover:border-[#B08D57]">
              <KeyRound className="w-4 h-4 text-[#8F6F40]" aria-hidden="true" />
            </span>
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight whitespace-nowrap shrink-0">
              {SITE_CONFIG.brandName}
            </span>
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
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
                      ? 'text-[#1B2A3A] after:absolute after:left-0 after:right-0 after:bottom-1 after:h-[1.5px] after:bg-[#B08D57]'
                      : 'text-[#5B6573] hover:text-[#1B2A3A]'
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
              className="hidden lg:inline-flex items-center justify-center min-h-[44px] px-5 py-2.5 rounded-md bg-[#B08D57] text-[#1B2A3A] text-sm font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Book a consultation
            </button>

            <button
              type="button"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-fullscreen-menu"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#E4DED3] bg-[#FAF8F5] text-[#1B2A3A] hover:bg-[#F1ECE4] transition-colors cursor-pointer"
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
          className="lg:hidden fixed inset-0 z-50 bg-[#FAF8F5] flex flex-col justify-between px-4 py-4 overflow-y-auto"
        >
          <div className="flex items-center justify-between h-12 border-b border-[#E4DED3] pb-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className="inline-flex items-center gap-2.5 text-[#1B2A3A]"
            >
              <span className="w-8 h-8 rounded-md border border-[#B08D57]/60 bg-[#F1ECE4] flex items-center justify-center">
                <KeyRound className="w-4 h-4 text-[#8F6F40]" aria-hidden="true" />
              </span>
              <span className="font-serif text-lg font-semibold">{SITE_CONFIG.brandName}</span>
            </a>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-md border border-[#E4DED3] bg-[#FFFFFF] text-[#1B2A3A] cursor-pointer"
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
                      ? 'bg-[#F1ECE4] text-[#1B2A3A] font-semibold'
                      : 'text-[#1F2A36] hover:bg-[#F1ECE4]/70'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-[#E4DED3] pb-2">
            <button
              type="button"
              onClick={handleBookClick}
              className="w-full min-h-[48px] px-6 py-3 rounded-md bg-[#B08D57] text-[#1B2A3A] text-base font-semibold hover:bg-[#8F6F40] hover:text-[#FAF8F5] transition-colors cursor-pointer"
            >
              Book a consultation
            </button>
          </div>
        </div>
      )}
    </>
  );
}
