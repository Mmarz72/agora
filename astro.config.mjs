// @ts-check
import { defineConfig } from 'astro/config';

// Hosted on GitHub Pages at its own domain, https://princetonagora.org (set in the repo's
// Settings > Pages). Old https://mmarz72.github.io/agora/ links redirect there.
// Internal links use the url() helper in src/site.ts, so a base path could be added back
// here without touching any page.
export default defineConfig({
  site: 'https://princetonagora.org',
  // The schedule page was called Readings until December 2026; keep old links working.
  redirects: { '/readings': '/discussions' },
});
