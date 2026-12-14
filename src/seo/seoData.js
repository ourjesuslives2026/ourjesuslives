// Single source of truth for SEO across the site.
//
// Used by:
//   • <Seo /> (src/components/Seo.jsx) — runtime <head> tags via react-helmet-async
//   • scripts/seo-postbuild.mjs        — static <head> per route + sitemap.xml at build time
//
// Plain ESM with no JSX so Node can import it directly.

import { branches, langLabel } from '../data/branches.js';
import { careSharePrograms } from '../data/careSharePrograms.js';

export const SITE = 'https://www.ourjesuslives.com';
export const SITE_NAME = 'Our Jesus Lives Ministries';
export const OG_IMAGE = `${SITE}/assets/og-image.jpg`;

const SOCIALS = [
  'https://www.facebook.com/ourjesuslivesministries/',
  'https://youtube.com/@ourjesuslives',
  'https://www.instagram.com/ourjesuslivesministries',
];

const LOCALE = 'en_GB';

// ── helpers ─────────────────────────────────────────────────────────────────

function clip(text, max = 158) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(' ')).replace(/[\s,;:—-]+$/, '') + '…';
}

function joinLangs(codes) {
  const names = codes.map(c => langLabel[c]);
  return names.length > 1
    ? `${names.slice(0, -1).join(', ')} & ${names[names.length - 1]}`
    : names[0];
}

// ── structured data ─────────────────────────────────────────────────────────

const churchJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Church',
  '@id': `${SITE}/#church`,
  name: SITE_NAME,
  alternateName: [
    'OJL Ministries',
    'ഔർ ജീസസ് ലൈവ്സ് മിനിസ്ട്രീസ്',
    'அவர் ஜீசஸ் லைவ்ஸ் மினிஸ்ட்ரீஸ்',
    'आवर जीसस लाइव्स मिनिस्ट्रीज़',
  ],
  description:
    'A Christ-centred church family serving communities across the UK through worship, prayer, teaching, fellowship and compassionate outreach — in English, Malayalam, Tamil and Hindi.',
  url: SITE,
  logo: `${SITE}/apple-touch-icon.png`,
  image: OG_IMAGE,
  telephone: '+447765450545',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Longley Lane',
    addressLocality: 'Sheffield',
    postalCode: 'S5 7AF',
    addressCountry: 'GB',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Sunday',
    opens: '12:30',
    closes: '14:30',
  },
  areaServed: { '@type': 'Country', name: 'United Kingdom' },
  sameAs: SOCIALS,
};

// ── per-page entries ────────────────────────────────────────────────────────

export const HOME = {
  path: '/',
  title: 'Our Jesus Lives | Malayalam, Tamil, Hindi & English Church, UK',
  description:
    'Churches in Sheffield, Scunthorpe, Tipton, Mansfield, Barnsley, Chesterfield & Doncaster — worship in Malayalam (മലയാളം), Tamil (தமிழ்), Hindi (हिन्दी) & English.',
  jsonLd: churchJsonLd,
};

export const staticPages = {
  '/statement-of-faith': {
    path: '/statement-of-faith',
    title: 'Statement of Faith | Our Jesus Lives Ministries',
    description:
      "What Our Jesus Lives Ministries believes: one God — Father, Son and Holy Spirit; the Bible as God's Word; salvation through Jesus Christ; and His soon return.",
  },
  '/events': {
    path: '/events',
    title: 'Upcoming Events | Our Jesus Lives Ministries',
    description:
      'Upcoming services, gatherings and events across Our Jesus Lives Ministries churches in Sheffield, Mansfield and the UK.',
  },
  '/contact': {
    path: '/contact',
    title: 'Contact Us | Our Jesus Lives Ministries, Sheffield',
    description:
      'Contact Our Jesus Lives Ministries in Sheffield — call +44 7765 450545 or email ourjesuslives@gmail.com and we will guide you to your nearest church.',
  },
  '/gallery': {
    path: '/gallery',
    title: 'Gallery | Our Jesus Lives Ministries',
    description:
      'Photos of worship, fellowship, outreach and church family life across Our Jesus Lives Ministries branches in the UK.',
  },
  '/youth': {
    path: '/youth',
    title: 'Youth Ministry — A Generation 4 Jesus | Our Jesus Lives Ministries',
    description:
      "Youth's 4 Him — young people who have decided to follow Jesus. We gather the last Saturday of every month for worship, the Word, activities and discussion.",
  },
  '/care-share': {
    path: '/care-share',
    title: 'Care & Share Charity | Our Jesus Lives Ministries',
    description:
      'Care & Share is a non-profit run by Our Jesus Lives Ministries, helping people in need across the UK, Nepal, Kerala, Chennai and Mumbai since 2012. Donate online.',
  },
};

// Native-script names for each branch. Shown on the branch page, added to its
// <title> and structured data, so people searching in Malayalam / Tamil / Hindi
// script can match the right church.
export const branchNativeNames = {
  'sheffield-main': [{ lang: 'ml', text: 'ഷെഫീൽഡ് മലയാളം ചർച്ച്' }],
  'sheffield-tamil': [{ lang: 'ta', text: 'ஷெபீல்ட் தமிழ் திருச்சபை' }],
  'sheffield-hindi': [{ lang: 'hi', text: 'शेफ़ील्ड हिंदी चर्च' }],
  scunthorpe: [{ lang: 'ml', text: 'സ്കന്തോർപ്പ് മലയാളം ചർച്ച്' }],
  tipton: [{ lang: 'ml', text: 'ടിപ്റ്റൺ മലയാളം ചർച്ച്' }],
  barnsley: [{ lang: 'ml', text: 'ബാർൺസ്ലി മലയാളം ചർച്ച്' }],
  chesterfield: [{ lang: 'ml', text: 'ചെസ്റ്റർഫീൽഡ് മലയാളം ചർച്ച്' }],
  doncaster: [{ lang: 'ml', text: 'ഡോൺകാസ്റ്റർ മലയാളം ചർച്ച്' }],
  mansfield: [
    { lang: 'ml', text: 'മാൻസ്ഫീൽഡ് മലയാളം ചർച്ച്' },
    { lang: 'ta', text: 'மேன்ஸ்ஃபீல்ட் தமிழ் திருச்சபை' },
    { lang: 'hi', text: 'मैन्सफ़ील्ड हिंदी चर्च' },
  ],
};

export function branchEntry(branch) {
  const path = `/branch/${branch.id}`;
  const natives = branchNativeNames[branch.id] || [];
  const title = natives.length
    ? `${branch.shortName} (${natives[0].text}) | ${SITE_NAME}`
    : `${branch.shortName} | ${SITE_NAME}`;
  const description = clip(
    `${joinLangs(branch.langs)} church in ${branch.city}, UK — ${branch.desc}`,
  );
  const phone =
    branch.pastoralPhone ||
    branch.meta?.find(m => ['Phone', 'Contact'].includes(m.k))?.v;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Church',
    name: branch.shortName,
    description: branch.desc,
    url: `${SITE}${path}`,
    ...(natives.length && { alternateName: natives.map(n => n.text) }),
    ...(phone && { telephone: phone }),
    ...(branch.addr && {
      address: {
        '@type': 'PostalAddress',
        streetAddress: branch.addr,
        addressLocality: branch.city,
        addressCountry: 'GB',
      },
    }),
    parentOrganization: { '@type': 'Organization', name: SITE_NAME, url: SITE },
  };

  return { path, title, description, jsonLd };
}

export function careShareProgramEntry(program) {
  return {
    path: `/care-share/${program.id}`,
    title: `${program.name} | Care & Share — ${SITE_NAME}`,
    description: clip(program.heroDesc),
  };
}

// ── normalisation (shared by <Seo /> and the build script) ──────────────────

export function buildMeta({
  title,
  description,
  path = '/',
  jsonLd,
  image = OG_IMAGE,
  noindex = false,
}) {
  return {
    title,
    description,
    canonical: `${SITE}${path}`,
    lang: 'en',
    locale: LOCALE,
    image,
    noindex,
    jsonLd: jsonLd ? JSON.stringify(jsonLd) : null,
  };
}

// Every indexable route on the site — drives the sitemap and static <head> generation.
export function getAllEntries() {
  return [
    HOME,
    ...Object.values(staticPages),
    ...branches.map(branchEntry),
    ...careSharePrograms.map(careShareProgramEntry),
  ];
}
