import type { APIRoute } from 'astro';
import { appName } from '../data/brand';
import { langNames, langs } from '../data/i18n';
import { appStoreLink, directory, landingPath } from '../data/specs';

/** A plain-text summary of the site for AI assistants (https://llmstxt.org). */
export const GET: APIRoute = ({ site }) => {
  const base = site ?? new URL('https://passportphotofit.lixul.com/');
  const abs = (path: string) => new URL(path, base).href;
  const lines = [
    `# ${appName}`,
    '',
    '> A free iPhone and iPad app that makes passport, visa, ID and resume photos at the exact size each document asks for. It replaces the background, checks head size, eye line and lighting against the official rules, and saves the photo or a print sheet with cut marks. Saving is free with no watermark, there is no account and no advertising, and photos are processed on the device and never uploaded.',
    '',
    `- App Store: ${appStoreLink('en')}`,
    `- Support and FAQ: ${abs('/support/')}`,
    `- Privacy policy: ${abs('/privacy/')}`,
    `- Languages: ${langs.map((lang) => `${langNames[lang]} (${abs(landingPath(lang))})`).join(', ')}`,
    '',
    'Each page below gives one document\'s photo size, pixel size, background colour, head height, file limits, the issuing authority and the date the rules were last checked.',
    '',
    ...directory('en').flatMap((group) => [
      `## ${group.title}`,
      '',
      ...group.items.map((item) => `- [${item.name}](${abs(item.href)}): ${item.size}`),
      '',
    ]),
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
