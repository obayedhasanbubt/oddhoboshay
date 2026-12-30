import { SITE_URL, absolute } from './_seo/site';

export const dynamic = 'force-static';

// Search and AI-answer crawlers are welcome. Personal pages carry a noindex tag
// instead of a Disallow, so crawlers can read that tag.
const AI_BOTS = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Bingbot'];

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }, { userAgent: AI_BOTS, allow: '/' }],
    sitemap: SITE_URL ? absolute('/sitemap.xml') : undefined
  };
}
