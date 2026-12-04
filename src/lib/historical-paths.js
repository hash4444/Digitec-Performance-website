export const normalizeContentPath = (path) => path.replace(/\/{2,}/g, '/').toLowerCase().replace(/\/+$/, '') || '/';

// Hold the exact established variants until Search Console confirms ownership.
export const isPreservedOilPath = (path) => /^\/(?:ar\/)?services\/mercedes-oil-change-dubai\/$/.test(path);
