import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = path.resolve('dist');
const SERVER_ENTRY = path.resolve('.ssr-build/entry-server.js');
const SITE_ORIGIN = 'https://sandrahirsch.online';
const OG_IMAGE = `${SITE_ORIGIN}/images/og-seelenplan-buch-1200x630.jpg`;

const ROUTES = [
  {
    path: '/',
    outfile: 'index.html',
    title: 'Deutung deines Geburtsnamens zur Selbstreflexion – Sandra Hirsch',
    description:
      'Schriftliche Deutung deines Geburtsnamens zur Selbstreflexion. Als PDF per E-Mail binnen 24 Stunden. Mit Geld-zurück-Garantie.',
  },
  {
    path: '/admin/impressum',
    outfile: 'admin/impressum/index.html',
    title: 'Impressum | Sandra Hirsch',
    description: 'Impressum von Metatron Media House LLP für sandrahirsch.online.',
  },
  {
    path: '/admin/datenschutz',
    outfile: 'admin/datenschutz/index.html',
    title: 'Datenschutzerklärung | Sandra Hirsch',
    description: 'Datenschutzerklärung für sandrahirsch.online.',
  },
  {
    path: '/admin/agb',
    outfile: 'admin/agb/index.html',
    title: 'AGB & Nutzungsbedingungen | Sandra Hirsch',
    description: 'Allgemeine Geschäftsbedingungen und Nutzungsbedingungen.',
  },
  {
    path: '/support',
    outfile: 'support/index.html',
    title: 'Support | Sandra Hirsch',
    description: 'Support und Kontakt für Fragen zu deinem Seelenplan-Report.',
  },
  {
    path: '/partner',
    outfile: 'partner/index.html',
    title: 'Partnerprogramm | Sandra Hirsch',
    description: 'Informationen zum Partnerprogramm für den Seelenplan-Report.',
  },
];

function canonicalFor(routePath) {
  return routePath === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${routePath}`;
}

function replaceTag(html, pattern, replacement) {
  if (!pattern.test(html)) {
    throw new Error(`Prerender template is missing expected tag: ${pattern}`);
  }
  return html.replace(pattern, replacement);
}

function applyMeta(template, route, appHtml) {
  const canonical = canonicalFor(route.path);
  let html = template;
  html = replaceTag(html, /<title>[^<]*<\/title>/, `<title>${route.title}</title>`);
  html = replaceTag(html, /<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${canonical}" />`);
  html = replaceTag(html, /<meta name="title" content="[^"]*"\s*\/>/, `<meta name="title" content="${route.title}" />`);
  html = replaceTag(html, /<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${route.title}" />`);
  html = replaceTag(html, /<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${route.description}" />`);
  html = replaceTag(
    html,
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${route.description}" />`,
  );
  html = replaceTag(html, /<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${canonical}" />`);
  html = replaceTag(html, /<meta name="twitter:title" content="[^"]*"\s*\/>/, `<meta name="twitter:title" content="${route.title}" />`);
  html = replaceTag(
    html,
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${route.description}" />`,
  );
  html = replaceTag(
    html,
    /<meta name="twitter:image" content="[^"]*"\s*\/>/,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:image" content="[^"]*" id="social-image"\s*\/>/,
    `<meta property="og:image" content="${OG_IMAGE}" id="social-image" />`,
  );
  html = replaceTag(
    html,
    /<meta property="og:image:secure_url" content="[^"]*"\s*\/>/,
    `<meta property="og:image:secure_url" content="${OG_IMAGE}" />`,
  );
  html = replaceTag(html, /<div id="root"><\/div>/, `<div id="root">${appHtml}</div>`);
  return html;
}

function writeHtml(relativePath, html) {
  const outPath = path.join(DIST, relativePath);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, html);
}

async function main() {
  const templatePath = path.join(DIST, 'index.html');
  const template = fs.readFileSync(templatePath, 'utf8');
  const { render } = await import(pathToFileURL(SERVER_ENTRY).href);

  for (const route of ROUTES) {
    const appHtml = render(route.path);
    if (!appHtml || appHtml.includes('Lade Inhalte')) {
      throw new Error(`Prerender for ${route.path} did not produce full page HTML`);
    }
    const html = applyMeta(template, route, appHtml);
    writeHtml(route.outfile, html);
    console.log(`prerendered ${route.path} -> dist/${route.outfile}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
