import type { APIRoute } from 'astro';

/**
 * Everything is public. The assistants' crawlers are named as well, so that a later blanket rule
 * cannot shut them out by accident: these are how ChatGPT, Claude, Gemini, Perplexity, Copilot and
 * Meta AI read the site when they answer a question.
 */
const assistants = [
  'OAI-SearchBot',
  'ChatGPT-User',
  'GPTBot',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'meta-externalagent',
  'Bingbot',
];

export const GET: APIRoute = ({ site }) => {
  const sitemap = site ? new URL('sitemap.xml', site).href : '/sitemap.xml';
  const body = [
    'User-agent: *',
    'Allow: /',
    '',
    ...assistants.flatMap((agent) => [`User-agent: ${agent}`, 'Allow: /', '']),
    `Sitemap: ${sitemap}`,
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
