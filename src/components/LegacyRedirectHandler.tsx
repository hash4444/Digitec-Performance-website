import { startTransition, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { isRecognizedBrowserPath } from '@/lib/browser-route-policy';
import { isPreservedOilPath, normalizeContentPath } from '@/lib/historical-paths';

const normalizeAttributionSearch = (search: string) => {
  const retained = new URLSearchParams();

  new URLSearchParams(search).forEach((value, key) => {
    const normalizedKey = key.toLowerCase();
    if (normalizedKey === 'gclid' || /^utm_[a-z0-9_]+$/.test(normalizedKey)) {
      retained.append(normalizedKey, value);
    }
  });

  const normalized = retained.toString();
  return normalized ? `?${normalized}` : '';
};

/**
 * Client-side cleanup for legacy and marketing URLs. HTTP redirects remain the
 * responsibility of the hosting layer; this keeps browser navigation clean when
 * a legacy URL reaches the React application.
 */
export const LegacyRedirectHandler = () => {
  const { pathname, search, hash } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isRecognizedBrowserPath(pathname)) return;
    const nextPath = isPreservedOilPath(pathname) ? pathname : normalizeContentPath(pathname);
    let changed = nextPath !== pathname;

    // Retain attribution parameters and remove legacy or unrelated query junk.
    //    Canonical URL generation is handled independently by the SEO layer.
    const isMercedesPath = /(?:^|\/)(?:best-)?mercedes(?:-|\/|$)/.test(nextPath);
    const nextSearch = isMercedesPath ? search : normalizeAttributionSearch(search);
    if (nextSearch !== search) {
      changed = true;
    }

    // Force the production origin while preserving allowed attribution data.
    if (typeof window !== 'undefined') {
      const { hostname, protocol } = window.location;
      const isProdHost = hostname === 'digitecme.com' || hostname === 'www.digitecme.com';
      const needsOriginFix = isProdHost && (hostname === 'www.digitecme.com' || protocol !== 'https:');
      if (needsOriginFix) {
        window.location.replace(`https://digitecme.com${nextPath}${nextSearch}${hash}`);
        return;
      }
    }

    if (changed) {
      // A normalized URL can arrive while a lazy route is still hydrating.
      // Mark the location update as non-urgent so React can finish reusing the
      // prerendered Suspense boundary instead of switching it to client render.
      startTransition(() => {
        navigate(`${nextPath}${nextSearch}${hash}`, { replace: true });
      });
    }
  }, [pathname, search, hash, navigate]);

  return null;
};

export default LegacyRedirectHandler;
