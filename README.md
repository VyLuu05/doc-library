# Document

A standalone React + TypeScript knowledge library for UX, Product Owner, and UI notes.
Document articles use a centered, long-form newsletter layout with a byline, date, readable
body typography, section dividers, lists, and callouts.

## Run locally

```sh
npm install
npm run dev
```

## Add a document

Articles are Markdown files in `content/<ux|po|ui>/<slug>.md`. They are loaded automatically
into the sidebar, home page, search and table of contents.

```sh
npm run new -- ux "Tiêu đề bài viết"   # create a draft from the template
npm run check                          # validate all articles
npm run verify                         # lint + check + build (same as CI)
```

The full draft → review → published workflow, the Markdown format and the GitHub Pages setup
are described in [CONTRIBUTING.md](CONTRIBUTING.md).

## Project structure

```
doc/
├── .github/
│   ├── workflows/ci-deploy.yml   # CI: lint → check → build, then deploy to GitHub Pages
│   └── pull_request_template.md  # review checklist for every PR
├── content/                      # ✍️ articles: the only folder writers need
│   ├── _templates/article.md     #    template used by `npm run new`
│   ├── ux/  po/  ui/             #    one .md per article; images in <group>/images/
├── scripts/
│   ├── new-article.ts            # npm run new
│   └── check-content.ts          # npm run check
├── src/
│   ├── lib/
│   │   ├── markdown.ts           # Markdown → Article parser (shared with scripts)
│   │   └── content.ts            # loads content/, resolves images, filters drafts
│   ├── App.tsx  main.tsx  styles.css
├── CONTRIBUTING.md               # writing → review → publish workflow
└── vite.config.ts                # drops unpublished articles from production builds
```

`dist/` (build output) and `node_modules/` are generated and git-ignored.
