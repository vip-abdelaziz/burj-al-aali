// Resolves a public/ path (e.g. '/images/hero.jpg'). On the normal site this returns the
// path unchanged; the single-file preview build injects window.__ASSETS__ with embedded
// copies so the preview works without a server. Uploaded images (http/data URLs) pass through.
export const asset = (path) => (typeof window !== 'undefined' && window.__ASSETS__?.[path]) || path;
