import { useCallback, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';

export type AppRoute = '/' | '/services' | '/process' | '/projects' | '/about' | '/contact';

const VALID_ROUTES: readonly AppRoute[] = [
  '/',
  '/services',
  '/process',
  '/projects',
  '/about',
  '/contact',
] as const;

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  return (VALID_ROUTES as readonly string[]).includes(cleaned)
    ? (cleaned as AppRoute)
    : '/';
}

export function isPlainLeftClick(e: ReactMouseEvent<HTMLAnchorElement>): boolean {
  return (
    !e.defaultPrevented &&
    e.button === 0 &&
    !e.metaKey &&
    !e.altKey &&
    !e.ctrlKey &&
    !e.shiftKey
  );
}

export function useAppRoute() {
  const [route, setRoute] = useState<AppRoute>(() => {
    if (typeof window === 'undefined') return '/';
    return normalizeRoute(window.location.pathname);
  });

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    if (window.location.pathname === next) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', next);
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return { route, navigate };
}
