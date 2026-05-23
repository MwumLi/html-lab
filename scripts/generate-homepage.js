const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DEMOS_DIR = path.join(ROOT, 'demos');
const OUTPUT_INDEX = path.join(ROOT, 'index.html');
const OUTPUT_CSS = path.join(ROOT, 'style.css');

function slugToTitle(slug) {
  return slug
    .split('-')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

function extractMetaFromHtml(html) {
  const headMatch = html.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
  if (!headMatch) return {};
  const head = headMatch[1];

  const descMatch = head.match(/<meta\s+name="description"\s+content="([^"]*)"/i);
  const tagsMatch = head.match(/<meta\s+name="tags"\s+content="([^"]*)"/i);
  const titleMatch = head.match(/<title>([^<]*)<\/title>/i);

  const result = {};
  if (titleMatch) result.title = titleMatch[1].trim();
  if (descMatch) result.description = descMatch[1];
  if (tagsMatch) result.tags = tagsMatch[1].split(',').map(t => t.trim()).filter(Boolean);
  return result;
}

function collectDemos() {
  if (!fs.existsSync(DEMOS_DIR)) {
    console.log('No demos/ directory found.');
    return [];
  }

  const entries = fs.readdirSync(DEMOS_DIR, { withFileTypes: true });
  const demos = [];

  for (const entry of entries) {
    if (!entry.isDirectory() || entry.name.startsWith('_')) continue;

    const slug = entry.name;
    const demoPath = path.join(DEMOS_DIR, slug);
    const indexPath = path.join(demoPath, 'index.html');

    if (!fs.existsSync(indexPath)) continue;

    let meta = { slug };

    // Priority 1: _meta.json
    const metaPath = path.join(demoPath, '_meta.json');
    if (fs.existsSync(metaPath)) {
      try {
        const fileMeta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
        if (fileMeta.title) meta.title = fileMeta.title;
        if (fileMeta.description) meta.description = fileMeta.description;
        if (fileMeta.tags) meta.tags = fileMeta.tags;
      } catch (e) {
        console.warn(`Warning: Failed to parse demos/${slug}/_meta.json: ${e.message}`);
      }
    }

    // Priority 2: HTML meta tags (fallback)
    const html = fs.readFileSync(indexPath, 'utf8');
    const htmlMeta = extractMetaFromHtml(html);
    if (!meta.title && htmlMeta.title) meta.title = htmlMeta.title;
    if (!meta.description && htmlMeta.description) meta.description = htmlMeta.description;
    if (!meta.tags && htmlMeta.tags) meta.tags = htmlMeta.tags;

    // Priority 3: folder name (final fallback)
    if (!meta.title) meta.title = slugToTitle(slug);

    demos.push(meta);
  }

  return demos.sort((a, b) => a.slug.localeCompare(b.slug));
}

function generateCss() {
  return `* { margin: 0; padding: 0; box-sizing: border-box; }

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  background: #0f0f0f;
  color: #e8e8e8;
  line-height: 1.6;
}

header {
  text-align: center;
  padding: 3rem 2rem 2rem;
}

header h1 {
  font-size: 2.5rem;
  font-weight: 700;
  color: #fff;
  margin-bottom: 0.5rem;
}

header p {
  font-size: 1.1rem;
  color: #999;
}

main {
  max-width: 1200px;
  margin: 0 auto;
  padding: 1rem 2rem 3rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.5rem;
}

.card {
  display: block;
  border: 1px solid #2a2a2a;
  border-radius: 10px;
  padding: 1.5rem;
  background: #1a1a1a;
  text-decoration: none;
  color: #e8e8e8;
  transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s;
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.4);
  border-color: #444;
}

.card h2 {
  font-size: 1.25rem;
  font-weight: 600;
  color: #fff;
  margin-bottom: 0.5rem;
}

.card p {
  font-size: 0.9rem;
  color: #aaa;
  margin-bottom: 0.75rem;
}

.tags {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.tag {
  font-size: 0.75rem;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  background: #2a2a2a;
  color: #ccc;
}

.empty {
  text-align: center;
  padding: 4rem 2rem;
  color: #666;
  font-size: 1.2rem;
}

footer {
  text-align: center;
  padding: 2rem;
  color: #555;
  font-size: 0.85rem;
}
`;
}

function generateHtml(demos) {
  const cardsHtml = demos.length > 0
    ? demos.map(d => {
        const descHtml = d.description ? `<p>${d.description}</p>` : '';
        const tagsHtml = d.tags && d.tags.length > 0
          ? `<div class="tags">${d.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>`
          : '';
        return `<a class="card" href="demos/${d.slug}/" target="_blank">
  <h2>${d.title}</h2>
  ${descHtml}${tagsHtml}
</a>`;
      }).join('\n')
    : '<p class="empty">No demos yet. Add a folder under demos/ with an index.html to get started.</p>';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>HTML Lab</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header>
    <h1>HTML Lab</h1>
    <p>Live interactive demos & front-end prototypes &mdash; small experiments, big fun.</p>
  </header>
  <main>
    <div class="grid">
${cardsHtml}
    </div>
  </main>
  <footer>
    Push to deploy.
  </footer>
</body>
</html>`;
}

function build() {
  const demos = collectDemos();
  console.log(`Found ${demos.length} demo(s): ${demos.map(d => d.slug).join(', ') || 'none'}`);

  fs.writeFileSync(OUTPUT_INDEX, generateHtml(demos));
  fs.writeFileSync(OUTPUT_CSS, generateCss());
  console.log(`Homepage generated → ${OUTPUT_INDEX}, ${OUTPUT_CSS}`);
}

module.exports = { build, collectDemos, generateCss, generateHtml };

if (require.main === module) {
  build();
}