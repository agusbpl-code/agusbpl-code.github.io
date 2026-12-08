# agusbpl-web — Personal Website, YouTube Hub & BI Consulting

Static, bilingual (ES/EN) personal website for **Agustín Barthe Placenave (`@agusbpl`)**, designed around a single priority order: **YouTube builds → BI & Data consulting clients → Data/AI job search**. Zero build step, zero runtime CSS framework, and verified against `impeccable detect` (0 anti-patterns).

## Quick path

1. **Preview locally:** Open `index.html` directly in your browser (or run `python3 -m http.server 8080`).
2. **Add a new YouTube video or project:** Append an entry to the `BUILDS` array in `app.js` using the template below.
3. **Deploy for free to GitHub Pages:**
   ```bash
   gh repo create agusbpl-code.github.io --public --source=. --remote=origin --push
   ```
   Live URL: `https://agusbpl-code.github.io/`

## Project map

| File | Responsibility |
|------|----------------|
| `index.html` | Semantic layout, SEO/OpenGraph/JSON-LD metadata, SVG favicon, bilingual `data-i18n` hooks |
| `styles.css` | Editorial light theme (default), warm-charcoal dark toggle, responsive grid, `@media print` CV |
| `app.js` | ES/EN dictionary, static `BUILDS` catalog, category filters, `youtube-nocookie.com` facade, copy-email toast |
| `assets/avatar.webp` | Optimized 33KB transparent portrait used in Hero & navbar |
| `assets/avatar.png` | Transparent portrait fallback |
| `assets/youtube_avatar.png` | 800×800 Editorial Yellow YouTube channel avatar (also used as `og:image`) |
| `DESIGN.md` | Brand system, palette tokens, typography rules, and YouTube continuity guidelines |

## Adding a new video or project

Edit `BUILDS` in `app.js` and add a new object at the top of the array:

```js
{
  id: 'yt-short-slug',
  featured: false, // Set true on only one flagship item
  category: 'bi',  // 'ai' | 'bi' | 'data'
  youtubeId: '11_CHAR_ID', // Or null for non-video projects
  githubUrl: 'https://github.com/agusbpl-code/repo-name', // Optional
  meta: { es: 'Mes 2026 · 10:00', en: 'Month 2026 · 10:00' },
  title: {
    es: 'Título en español',
    en: 'Title in English',
  },
  description: {
    es: 'Resumen breve del problema y la solución.',
    en: 'Short summary of the problem and solution.',
  },
  tags: ['PostgreSQL', 'Metabase', 'Python'],
}
```

## Verification checklist

- [ ] `node --check app.js` passes with zero syntax errors.
- [ ] `impeccable detect index.html` reports 0 anti-patterns.
- [ ] Both **ES** and **EN** toggles render with no missing translation keys.
- [ ] Both **Light** (default) and **Dark** themes have readable contrast.
- [ ] Print preview (`CV (PDF)`) outputs a clean A4 resume without nav buttons or iframes.

## Next step

See [`DESIGN.md`](./DESIGN.md) before changing colors, fonts, or YouTube thumbnail/avatar styling.
