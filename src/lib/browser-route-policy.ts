import routingPaths from '@/lib/routing-paths.json';
import localizedFallbacks from '@/i18n/arabic-route-fallbacks.json';
import { normalizeContentPath } from '@/lib/historical-paths';

const recognized = new Set([...routingPaths.validPaths, ...routingPaths.legacyPaths, ...Object.keys(localizedFallbacks)]);

export const isRecognizedBrowserPath = (path: string) => recognized.has(normalizeContentPath(path));
