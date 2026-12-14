import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { buildMeta } from '../seo/seoData';

// Sets every SEO-relevant <head> tag for a page: title, description, canonical,
// Open Graph / Twitter cards, <html lang> and JSON-LD.
//
// The production build pre-writes the same tags into each route's static HTML
// (scripts/seo-postbuild.mjs) so crawlers and link previews that don't run
// JavaScript still see them. Those static copies carry `data-seo-static`; we
// remove them here once React takes over so tags are never duplicated.
export default function Seo(props) {
  const m = buildMeta(props);

  useEffect(() => {
    document.querySelectorAll('[data-seo-static]').forEach(el => el.remove());
  }, []);

  return (
    <Helmet htmlAttributes={{ lang: m.lang }}>
      <title>{m.title}</title>
      <meta name="description" content={m.description} />
      <meta name="robots" content={m.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large'} />
      <link rel="canonical" href={m.canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Our Jesus Lives Ministries" />
      <meta property="og:url" content={m.canonical} />
      <meta property="og:title" content={m.title} />
      <meta property="og:description" content={m.description} />
      <meta property="og:image" content={m.image} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:locale" content={m.locale} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={m.title} />
      <meta name="twitter:description" content={m.description} />
      <meta name="twitter:image" content={m.image} />

      {m.jsonLd && <script type="application/ld+json">{m.jsonLd}</script>}
    </Helmet>
  );
}
