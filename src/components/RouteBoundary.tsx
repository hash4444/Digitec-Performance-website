import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import NotFound from '@/pages/NotFound';
import { isRecognizedBrowserPath } from '@/lib/browser-route-policy';

/** Reject unknown slugs before dynamic components can redirect them to a hub. */
export default function RouteBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return isRecognizedBrowserPath(pathname) ? children : <NotFound />;
}
