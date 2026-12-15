/**
 * The photo size pages are generated from the app's document catalog.
 *
 * `spec_catalog.json` is a copy of `IDLens/IDLens/Resources/spec_catalog.json` in the app repo
 * (`qbatch/id-lens-ios`), and `app_strings.json` is a small export of the app's translations.
 * Refresh both when the app's catalog changes, so the site never states a rule the app does not.
 */
import catalog from './spec_catalog.json';
import appStrings from './app_strings.json';
import { appStoreId } from './brand';
import { langs, strings, storefront, type Lang, type Strings } from './i18n';

export interface Spec {
  id: string;
  name: Record<string, string>;
  usage?: Record<string, string> | null;
  tips: Record<string, string[]>;
  category: 'visas' | 'general' | 'cn-docs' | 'exams';
  countries: string[];
  printMm: [number, number] | null;
  pixels: [number, number];
  dpi: number;
  backgrounds: string[];
  headHeightRatio: [number, number];
  eyeLineFromTopRatio: [number, number];
  file: { minKb: number | null; maxKb: number | null };
  rules: { retouch: boolean; mouthClosed: boolean; glassesGlare: boolean };
  source?: { authority: string; url: string; checked: string } | null;
  popularRank?: number | null;
  popularRankIntl?: number | null;
}

export const specs = (catalog as unknown as { specs: Spec[] }).specs;

/** Readable URL names. A spec added to the catalog later falls back to its id. */
const slugs: Record<string, string> = {
  'g-1in-s': 'small-one-inch-photo',
  'g-1in': 'one-inch-photo',
  'g-1in-l': 'large-one-inch-photo',
  'g-2in-s': 'small-two-inch-photo',
  'g-2in': 'two-inch-photo',
  'g-3x4cm': '3x4-cm-photo',
  'g-4x6cm': '4x6-cm-photo',
  'g-5in': 'five-inch-photo',
  'uk-driving': 'uk-driving-licence-photo',
  'mx-infantil': 'mexico-infantil-photo',
  'cn-id': 'china-resident-id-photo',
  'cn-passport': 'china-passport-photo',
  'cn-hkmo': 'hong-kong-macau-pass-photo',
  'cn-tw': 'taiwan-pass-photo',
  'cn-ss': 'china-social-security-card-photo',
  'cn-res': 'china-residence-permit-photo',
  'cn-drive': 'china-driving-licence-photo',
  'cn-student': 'china-student-id-photo',
  'us-passport': 'us-passport-photo',
  'us-dv': 'dv-lottery-photo',
  'uk-passport': 'uk-passport-photo',
  'uk-passport-online': 'uk-passport-online-photo',
  'au-passport': 'australia-passport-photo',
  'es-dni': 'spain-dni-photo',
  'de-ausweis': 'german-passport-id-card-photo',
  'fr-identite': 'french-passport-id-card-photo',
  'it-cie': 'italian-id-card-cie-photo',
  'it-passaporto': 'italian-passport-photo',
  'nl-paspoort': 'dutch-passport-id-card-photo',
  'pl-dowod': 'polish-id-card-photo',
  'pl-paszport': 'polish-passport-photo',
  'pt-cc-bebe': 'portugal-citizen-card-baby-photo',
  'jp-passport': 'japan-passport-photo',
  'jp-mynumber': 'japan-my-number-card-photo',
  'kr-passport': 'south-korea-passport-photo',
  'kr-id': 'south-korea-resident-id-photo',
  'v-us': 'us-visa-photo',
  'v-schengen': 'schengen-visa-photo',
  'v-uk': 'uk-visa-photo',
  'v-jp': 'japan-visa-photo',
  'v-kr': 'south-korea-visa-photo',
  'v-ca': 'canada-visa-photo',
  'v-au': 'australia-visa-photo',
  'v-sg': 'singapore-visa-photo',
  'ex-act': 'act-test-photo',
  'ex-sat': 'sat-test-photo',
  'ex-civil': 'china-civil-service-exam-photo',
  'ex-cet': 'cet-4-6-photo',
  'ex-teacher': 'china-teacher-qualification-photo',
  'ex-ncre': 'china-computer-rank-exam-photo',
  'ex-acct': 'china-accounting-exam-photo',
  'ex-chsi': 'chsi-graduation-photo',
  'w-resume': 'resume-photo',
};

/**
 * Documents whose authority only takes photos from approved providers (see each spec's tips).
 * Their pages do not say the photo can be made at home.
 */
const restricted = new Set(['de-ausweis', 'fr-identite']);

/** Custom product pages in the App Store, for the languages each one is written in. */
const productPages: Record<string, { id: string; langs: Lang[] }> = {
  'us-passport': { id: 'ee0bbc7d-4931-4c7a-a829-eb5128a24a6e', langs: ['en'] },
  'us-dv': { id: 'e1e56833-ec12-4e03-85fa-20b8e5e0357b', langs: ['en', 'es'] },
  'v-schengen': { id: 'c885deba-e841-418c-a0f2-e633b5c76015', langs: ['en'] },
  'w-resume': { id: '69f5808a-9866-4405-b843-60994e6282b6', langs: ['en', 'ja', 'de'] },
  'g-3x4cm': { id: '69f5808a-9866-4405-b843-60994e6282b6', langs: ['ja'] },
};

export const slugOf = (spec: Spec) => slugs[spec.id] ?? `${spec.id}-photo`;
export const specBySlug = (slug: string) => specs.find((spec) => slugOf(spec) === slug);
export const isRestricted = (spec: Spec) => restricted.has(spec.id);

export const langPrefix = (lang: Lang) => (lang === 'en' ? '' : `/${lang}`);
export const specPath = (spec: Spec, lang: Lang) => `${langPrefix(lang)}/photo/${slugOf(spec)}/`;
export const directoryPath = (lang: Lang) => `${langPrefix(lang)}/photo/`;
export const landingPath = (lang: Lang) => `${langPrefix(lang)}/`;

export function appStoreLink(lang: Lang, spec?: Spec) {
  const url = new URL(`https://apps.apple.com/${storefront[lang]}/app/id${appStoreId}`);
  const page = spec && productPages[spec.id];
  if (page && page.langs.includes(lang)) url.searchParams.set('ppid', page.id);
  return url.href;
}

/** hreflang entries for a set of per-language paths. English is also the default. */
export function alternates(pathFor: (lang: Lang) => string, site: URL | string) {
  const list = langs.map((lang) => ({
    hreflang: lang === 'zh' ? 'zh-Hans' : lang,
    href: new URL(pathFor(lang), site).href,
  }));
  return [...list, { hreflang: 'x-default', href: new URL(pathFor('en'), site).href }];
}

const app = appStrings as Record<Lang, Record<string, string>>;
export const appText = (lang: Lang, key: string) => app[lang][key] ?? app.en[key];
export const categoryName = (lang: Lang, category: Spec['category']) =>
  appText(lang, { visas: 'chip_visas', general: 'chip_general', 'cn-docs': 'chip_cn_docs', exams: 'chip_exams' }[category]);

const fill = (template: string, values: Record<string, string>) =>
  template.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? '');

const number = (value: number, lang: Lang) =>
  new Intl.NumberFormat(lang === 'zh' ? 'zh-Hans' : lang, { maximumFractionDigits: 1 }).format(value);

const percent = (ratio: number) => `${Math.round(ratio * 100)}%`;

/** "2 × 2 in" when the millimetre size is a round inch size, else nothing. */
function inches(mm: [number, number], lang: Lang) {
  const sides = mm.map((side) => side / 25.4);
  if (!sides.every((side) => Math.abs(side * 2 - Math.round(side * 2)) < 0.01)) return '';
  return `${number(sides[0], lang)} × ${number(sides[1], lang)} in`;
}

function kilobytes(kb: number, lang: Lang) {
  return kb >= 1000 ? `${number(kb / 1000, lang)} MB` : `${number(kb, lang)} KB`;
}

function countryNames(spec: Spec, lang: Lang) {
  if (spec.countries.length === 0 || spec.countries.length > 6) return '';
  const names = new Intl.DisplayNames([lang === 'zh' ? 'zh-Hans' : lang], { type: 'region' });
  return spec.countries.map((code) => names.of(code) ?? code).join(strings[lang].comma);
}

export interface SpecView {
  spec: Spec;
  lang: Lang;
  t: Strings;
  name: string;
  /** "35 × 45 mm, 413 × 531 px", or the pixel size alone for a digital-only photo. */
  size: string;
  background: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  rows: { label: string; value: string }[];
  tips: string[];
  steps: string[];
  faqs: { question: string; answer: string }[];
  sourceDate: string;
  related: { name: string; href: string; size: string }[];
}

/** "50.8 × 50.8 mm (2 × 2 in), 600 × 600 px", or the pixel size alone for a digital-only photo. */
function sizeText(spec: Spec, lang: Lang) {
  const px = `${spec.pixels[0]} × ${spec.pixels[1]} px`;
  if (!spec.printMm) return px;
  const mm = `${number(spec.printMm[0], lang)} × ${number(spec.printMm[1], lang)} mm`;
  const inch = inches(spec.printMm, lang);
  return `${mm}${inch ? ` (${inch})` : ''}${strings[lang].comma}${px}`;
}

/** The size for a page title: the print size alone, so titles stay short. */
function shortSize(spec: Spec, lang: Lang) {
  if (!spec.printMm) return `${spec.pixels[0]} × ${spec.pixels[1]} px`;
  const mm = `${number(spec.printMm[0], lang)} × ${number(spec.printMm[1], lang)} mm`;
  const inch = inches(spec.printMm, lang);
  return inch ? `${inch} (${mm})` : mm;
}

/**
 * A document's name in a language. Two documents can share a name there (the Korean and Chinese
 * resident ID cards in Korean, for example), so those get their country added.
 */
export function nameOf(spec: Spec, lang: Lang) {
  const name = spec.name[lang] ?? spec.name.en;
  const shared = specs.some((other) => other.id !== spec.id && (other.name[lang] ?? other.name.en) === name);
  const countries = shared ? countryNames(spec, lang) : '';
  return countries ? `${name} (${countries})` : name;
}

function backgroundText(spec: Spec, lang: Lang, t: Strings) {
  const names = spec.backgrounds.map((code) => appText(lang, `bg_${code}`));
  if (names.length < 2) return names.join('');
  return `${names.slice(0, -1).join(t.comma)}${t.or}${names[names.length - 1]}`;
}

function related(spec: Spec, lang: Lang) {
  const sameCountry = specs.filter(
    (other) => other.id !== spec.id && other.countries.some((code) => spec.countries.includes(code)),
  );
  const sameCategory = specs.filter(
    (other) => other.id !== spec.id && other.category === spec.category && !sameCountry.includes(other),
  );
  return [...sameCountry, ...sameCategory].slice(0, 6).map((other) => ({
    name: nameOf(other, lang),
    href: specPath(other, lang),
    size: sizeText(other, lang),
  }));
}

export function viewSpec(spec: Spec, lang: Lang): SpecView {
  const t = strings[lang];
  const name = nameOf(spec, lang);
  const size = sizeText(spec, lang);
  const background = backgroundText(spec, lang, t);
  // English templates add the word "photo", so a name that already ends in it loses it there.
  const phraseName = lang === 'en' ? name.replace(/\s+photo$/i, '') : name;
  const values = { name: phraseName, size, bg: background };
  const height = spec.printMm?.[1];

  const rows: { label: string; value: string }[] = [];
  const usage = spec.usage?.[lang] ?? spec.usage?.en;
  if (usage) rows.push({ label: t.usedFor, value: usage });
  const countries = countryNames(spec, lang);
  if (countries) rows.push({ label: t.countries, value: countries });
  if (spec.printMm) {
    const mm = `${number(spec.printMm[0], lang)} × ${number(spec.printMm[1], lang)} mm`;
    const inch = inches(spec.printMm, lang);
    rows.push({ label: t.printSize, value: inch ? `${mm} (${inch})` : mm });
  } else {
    rows.push({ label: t.printSize, value: t.digitalOnly });
  }
  rows.push({ label: appText(lang, 'detail_pixels'), value: `${spec.pixels[0]} × ${spec.pixels[1]} px` });
  if (spec.printMm) rows.push({ label: t.resolution, value: `${spec.dpi} dpi` });
  rows.push({ label: appText(lang, 'detail_background'), value: background });
  const headShare = fill(t.ofHeight, {
    percent: `${percent(spec.headHeightRatio[0])}–${percent(spec.headHeightRatio[1])}`,
  });
  rows.push({
    label: appText(lang, 'detail_head'),
    value: height
      ? `${number(spec.headHeightRatio[0] * height, lang)}–${number(spec.headHeightRatio[1] * height, lang)} mm (${headShare})`
      : headShare,
  });
  rows.push({
    label: t.eyeLine,
    value: fill(t.fromTop, {
      percent: `${percent(spec.eyeLineFromTopRatio[0])}–${percent(spec.eyeLineFromTopRatio[1])}`,
    }),
  });
  const { minKb, maxKb } = spec.file;
  if (minKb && maxKb) {
    rows.push({
      label: appText(lang, 'detail_file'),
      value: fill(t.fileRange, { min: kilobytes(minKb, lang), max: kilobytes(maxKb, lang) }),
    });
  } else if (maxKb) {
    rows.push({ label: appText(lang, 'detail_file'), value: fill(t.fileMax, { kb: kilobytes(maxKb, lang) }) });
  }
  if (spec.rules.mouthClosed) rows.push({ label: t.expression, value: t.mouthClosed });
  if (spec.rules.glassesGlare) rows.push({ label: t.glasses, value: t.noGlare });
  rows.push({
    label: appText(lang, 'detail_retouch'),
    value: appText(lang, spec.rules.retouch ? 'retouch_allowed' : 'retouch_not_allowed'),
  });

  const intro = fill(t.intro, values);
  const step1 = fill(t.step1, { ...values, name: spec.name[lang] ?? spec.name.en });
  const faqs = [
    { question: fill(t.q1, values), answer: intro },
    { question: t.q2, answer: fill(t.a2, values) },
    { question: fill(t.q3, values), answer: isRestricted(spec) ? t.a3Restricted : fill(t.a3, values) },
  ];

  const sourceDate = spec.source
    ? new Intl.DateTimeFormat(lang === 'zh' ? 'zh-Hans' : lang, { dateStyle: 'long', timeZone: 'UTC' }).format(
        new Date(`${spec.source.checked}T00:00:00Z`),
      )
    : '';

  return {
    spec,
    lang,
    t,
    name,
    size,
    background,
    title: fill(t.title, { ...values, size: shortSize(spec, lang) }),
    // A restricted document's page must not promise a photo made at home.
    description: isRestricted(spec) ? intro : fill(t.description, values),
    h1: fill(t.h1, { ...values, name }),
    intro,
    rows,
    tips: spec.tips[lang] ?? spec.tips.en ?? [],
    steps: [step1, t.step2, t.step3],
    faqs,
    sourceDate,
    related: related(spec, lang),
  };
}

/** Specs grouped by category, most asked-for first, for the directory pages. */
export function directory(lang: Lang) {
  const order: Spec['category'][] = ['visas', 'general', 'exams', 'cn-docs'];
  const rank = (spec: Spec) => spec.popularRankIntl ?? spec.popularRank ?? 999;
  return order.map((category) => ({
    category,
    title: categoryName(lang, category),
    items: specs
      .filter((spec) => spec.category === category)
      .sort((a, b) => rank(a) - rank(b))
      .map((spec) => ({ name: nameOf(spec, lang), href: specPath(spec, lang), size: sizeText(spec, lang) })),
  }));
}

/** The specs to feature on a language's landing page. */
export function popular(lang: Lang, count = 12) {
  const home: Record<Lang, string[]> = {
    en: ['US', 'GB', 'AU', 'CA'], ja: ['JP'], ko: ['KR'], de: ['DE'], fr: ['FR'], it: ['IT'], es: ['ES', 'MX'], zh: ['CN'],
  };
  const local = specs.filter((spec) => spec.countries.some((code) => home[lang].includes(code)));
  const rest = specs
    .filter((spec) => !local.includes(spec) && spec.popularRankIntl != null)
    .sort((a, b) => (a.popularRankIntl ?? 999) - (b.popularRankIntl ?? 999));
  return [...local, ...rest].slice(0, count).map((spec) => ({
    name: nameOf(spec, lang),
    href: specPath(spec, lang),
    size: sizeText(spec, lang),
  }));
}
