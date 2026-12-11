import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MobileStickyBar } from './components/MobileStickyBar';
import { RouterProvider, useRouter } from './context/RouterContext';
import { SITE_CONFIG } from './data/siteConfig';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { OpenHousesPage } from './pages/OpenHousesPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { ReviewsPage } from './pages/ReviewsPage';
import { ServicesPage } from './pages/ServicesPage';

function PageView() {
  const { pathname } = useRouter();
  const normalized = pathname.toLowerCase().replace(/\/+$/, '') || '/';

  if (normalized === '/') return <HomePage />;
  if (normalized === '/about') return <AboutPage />;
  if (normalized === '/services') return <ServicesPage />;
  if (normalized === '/properties') return <PropertiesPage />;
  if (normalized === '/open-houses' && SITE_CONFIG.features.enableOpenHouses) {
    return <OpenHousesPage />;
  }
  if (normalized === '/reviews' && SITE_CONFIG.reviews.length > 0) {
    return <ReviewsPage />;
  }
  if (normalized === '/contact') return <ContactPage />;

  return <HomePage />;
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F2A36]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#1B2A3A] focus:text-[#FAF8F5] focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <PageView />
        </main>
        <Footer />
        <MobileStickyBar />
      </div>
    </RouterProvider>
  );
}
