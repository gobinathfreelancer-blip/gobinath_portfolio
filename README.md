# Gobinath — portfolio website

Built with [Astro](https://astro.build). Hosted on Netlify, which rebuilds the site every time this repository changes.

## Everyday edits

| To change… | Edit this file |
|---|---|
| Name, tagline, email, Fiverr / Upwork / LinkedIn links, headline numbers | `src/config.ts` |
| Service names and descriptions | `src/data/categories.ts` |
| A project | `src/content/projects/<project>.md` |
| About page story, languages, tools | `src/pages/about.astro` |

### Add a project
1. Copy any file in `src/content/projects/` and rename it (the file name becomes the web address, e.g. `my-project.md` → `/work/my-project/`).
2. Change the fields at the top: `title`, `category`, `summary`, `stats`, `languages`, `tools`.
   `category` must be one of: `multilingual-dtp`, `document-rebuild`, `publication-design`, `print-production`, `scriptwriting`, `language-services`.
3. Set `featured: true` to show it on the Home page. Lower `order` numbers come first.
4. Write the story under `## What I did` and `## The challenge`.

### Add images
Put them in `public/images/projects/<project>/` and reference them like this:

```yaml
cover: /images/projects/my-project/cover.jpg
gallery:
  - { src: /images/projects/my-project/before.jpg, caption: Original German page }
  - { src: /images/projects/my-project/after.jpg, caption: Tamil version }
```
Without a cover, the card shows a typographic cover made from the `glyph` field.

### Hide a project
Set `hidden: true`. The file stays, but the project disappears from the site.

## Run it locally (optional)
```
npm install
npm run dev
```
