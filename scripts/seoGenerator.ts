import fs from 'fs';
import path from 'path';
import { CATEGORIES } from '../src/data/categories.ts';
import { COUNTRIES } from '../src/data/countries.ts';
import { getPublishedTools } from '../src/data/tools.ts';

const SITE_URL = 'https://rajpetbox.online';

interface SitemapEntry {
  loc: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

export function buildSitemapXml(): string {
  const today = new Date().toISOString().slice(0, 10);
  const seen = new Set<string>();
  const entries: SitemapEntry[] = [];

  const add = (
    routePath: string,
    changefreq: SitemapEntry['changefreq'],
    priority: string,
    keepTrailingSlash = false
  ) => {
    const clean =
      routePath === '/'
        ? '/'
        : keepTrailingSlash
        ? `${routePath.replace(/\/+$/, '')}/`
        : routePath.replace(/\/+$/, '');
    const fullUrl = `${SITE_URL}${clean}`;
    if (seen.has(fullUrl)) return;
    seen.add(fullUrl);
    entries.push({ loc: fullUrl, changefreq, priority });
  };

  // 1. Core public pages (strictly tools-only: no articles/blog, no search URLs, no drafts)
  add('/', 'weekly', '1.0');
  add('/tools', 'weekly', '0.9');
  add('/categories', 'weekly', '0.85');
  add('/countries', 'weekly', '0.85');

  // 2. Published categories (15)
  for (const category of CATEGORIES) {
    if (category.status === 'published') {
      add(`/category/${category.slug}`, 'weekly', '0.85');
    }
  }

  // 3. Published tools (30)
  for (const tool of getPublishedTools()) {
    add(`/tools/${tool.slug}`, 'monthly', '0.9');
  }

  // 4. Country pages (10) — no trailing slash to match vercel.json trailingSlash: false
  for (const country of COUNTRIES) {
    add(`/country/${country.slug}`, 'monthly', '0.75', false);
  }

  // 5. Public informational pages
  add('/about', 'monthly', '0.6');
  add('/disclaimer', 'monthly', '0.5');
  add('/privacy', 'monthly', '0.5');
  add('/contact', 'monthly', '0.5');

  const urlNodes = entries
    .map(
      (e) => `  <url>
    <loc>${e.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlNodes}
</urlset>
`;
}

export function buildRobotsTxt(): string {
  return `# RajPetBox Robots.txt — https://rajpetbox.online
# A RajToolBox Network Website (Tools-Only Platform)

User-agent: *
Allow: /
Disallow: /drafts/
Disallow: /search
Disallow: /articles
Disallow: /*?*

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

export function writeSeoFiles(targetDirs: string[]) {
  const sitemapXml = buildSitemapXml();
  const robotsTxt = buildRobotsTxt();

  for (const dir of targetDirs) {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(path.join(dir, 'sitemap.xml'), sitemapXml, 'utf-8');
    fs.writeFileSync(path.join(dir, 'robots.txt'), robotsTxt, 'utf-8');
  }
}

// Allow direct CLI execution via `npx tsx scripts/seoGenerator.ts`
const isDirectRun =
  process.argv[1] &&
  path.resolve(process.argv[1]).endsWith(path.join('scripts', 'seoGenerator.ts'));

if (isDirectRun) {
  const root = process.cwd();
  const targets = [path.join(root, 'public')];
  if (fs.existsSync(path.join(root, 'dist'))) {
    targets.push(path.join(root, 'dist'));
  }
  writeSeoFiles(targets);
  console.log('Generated sitemap.xml and robots.txt for RajPetBox:', targets.join(', '));
}
