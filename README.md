# HTML Lab

Live interactive demos & front-end prototypes — small experiments, big fun. Push to deploy.

[中文文档](README_zh.md)

## Quick Start

```bash
npm install
npm run build    # generate homepage
npm run dev      # local dev server with auto-refresh
```

Open `index.html` in a browser, or use `npm run dev` for live preview with automatic rebuild.

## Adding a Demo

1. Create a folder under `demos/` with a lowercase, hyphen-separated name (e.g. `demos/my-demo/`)
2. Add an `index.html` — this is the only required file
3. Optionally add supporting files in the same folder (`style.css`, `script.js`, images, etc.)
4. Optionally add `_meta.json` for richer metadata (title, description, tags)
5. Optionally add `<meta name="description">` and `<meta name="tags">` tags in `index.html` `<head>` as a fallback
6. Push to `main` — CI builds and deploys automatically

### Minimal Example

Just a folder with an `index.html`. The homepage will use the folder name as the title.

### With Metadata

`demos/canvas-particles/_meta.json`:
```json
{
  "title": "Canvas Particles",
  "description": "Interactive particle system using HTML5 Canvas API",
  "tags": ["canvas", "animation", "interactive"]
}
```

All fields are optional. Missing fields fall back to HTML meta tags, then folder name.

### Metadata Priority

| Source | Title | Description | Tags |
|---|---|---|---|
| `_meta.json` | 1st priority | 1st priority | 1st priority |
| HTML `<title>` / `<meta>` tags | 2nd priority | 2nd priority | 2nd priority |
| Folder name (slug) | 3rd priority (hyphen → space, capitalize) | — | — |

## Demo Conventions

- Folder name = slug (lowercase, hyphen-separated)
- Each folder must contain `index.html`
- Use relative paths for resources within the demo folder
- Keep all demo files inside one folder — no nested subdirectories

## Deployment

### GitHub Pages

Push to `main` → GitHub Actions builds the homepage → deploys to GitHub Pages.

Configure: repo Settings → Pages → Source → "GitHub Actions"

### GitLab Pages

Push to `main` → GitLab CI builds the homepage → deploys to GitLab Pages.

No extra configuration needed — the `.gitlab-ci.yml` `pages` job handles it.

## Project Structure

```
html-lab/
├── demos/           # all demos live here
│   └── <slug>/      # one folder per demo
│       ├── index.html
│       ├── _meta.json  (optional)
│       └── ...         (optional supporting files)
├── scripts/
│   ├── generate-homepage.js
│   └── dev.js
├── .github/workflows/deploy.yml
├── .gitlab-ci.yml
├── package.json
└── README.md
```

`index.html` and `style.css` at the repo root are generated at build time and are not committed to git.

## License

MIT