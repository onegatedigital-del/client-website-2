import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { applyPageSEO } from '../utils/seo';
import { SearchFilterState } from '../data/listings';

interface RouterContextValue {
  pathname: string;
  navigate: (
    to: string,
    options?: {
      hash?: string;
      searchPrefill?: Partial<SearchFilterState>;
      focusTargetId?: string;
      alertCity?: string;
    }
  ) => void;
  searchFilters: SearchFilterState;
  setSearchFilters: React.Dispatch<React.SetStateAction<SearchFilterState>>;
  alertCityPrefill: string;
  setAlertCityPrefill: React.Dispatch<React.SetStateAction<string>>;
}

export const DEFAULT_FILTERS: SearchFilterState = {
  mode: 'buy',
  locations: [],
  propertyType: '',
  minPrice: '',
  maxPrice: '',
  beds: '',
  baths: '',
  sort: 'newest',
};

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    return window.location.pathname.replace(/\/+$/, '') || '/';
  });

  const [searchFilters, setSearchFilters] = useState<SearchFilterState>(DEFAULT_FILTERS);
  const [alertCityPrefill, setAlertCityPrefill] = useState<string>('All four cities');

  useEffect(() => {
    applyPageSEO(pathname);
  }, [pathname]);

  useEffect(() => {
    const handlePopState = () => {
      const next = window.location.pathname.replace(/\/+$/, '') || '/';
      setPathname(next);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback(
    (
      to: string,
      options?: {
        hash?: string;
        searchPrefill?: Partial<SearchFilterState>;
        focusTargetId?: string;
        alertCity?: string;
      }
    ) => {
      const [rawPath, rawHash] = to.split('#');
      const normalized = rawPath.replace(/\/+$/, '') || '/';
      const hash = options?.hash || (rawHash ? `#${rawHash}` : '');

      if (options?.searchPrefill) {
        setSearchFilters((prev) => ({ ...prev, ...options.searchPrefill }));
      }
      if (options?.alertCity) {
        setAlertCityPrefill(options.alertCity);
      }

      const fullUrl = `${normalized}${hash}`;
      if (window.location.pathname !== normalized || window.location.hash !== hash) {
        window.history.pushState({}, '', fullUrl);
      }

      setPathname(normalized);

      requestAnimationFrame(() => {
        if (hash) {
          const targetId = hash.replace('#', '');
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0 });
          }
        } else {
          window.scrollTo({ top: 0 });
        }

        if (options?.focusTargetId) {
          setTimeout(() => {
            const focusEl = document.getElementById(options.focusTargetId!);
            if (focusEl instanceof HTMLElement) {
              focusEl.focus();
            }
          }, 120);
        }
      });
    },
    []
  );

  return (
    <RouterContext.Provider
      value={{
        pathname,
        navigate,
        searchFilters,
        setSearchFilters,
        alertCityPrefill,
        setAlertCityPrefill,
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}
