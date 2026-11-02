# Phyziyx

Personal website and technical blog built with Jekyll and deployed with GitHub
Pages.

## Requirements

- Ruby 3.3+ (tested with Ruby 4.0 on Windows)
- Bundler (`gem install bundler`)
- Node.js 20+ and npm

## Setup

```sh
bundle install
npm install
```

## Local development

```sh
# Start Jekyll with LiveReload at http://127.0.0.1:4000
npm run preview

# Build the site into _site/
npm run build

# Remove generated files
npm run clean
```

## Linting

```sh
# CSS, Markdown, and formatting (YAML/JSON)
npm run lint

# Auto-fix CSS, Markdown, and formatting issues
npm run lint:fix

# Validate the generated HTML (requires a build first)
npm run build
npm run lint:html

# Run everything: lint, build, then validate HTML
npm run check
```

The linters are:

- **Stylelint** for `assets/css/**/*.css`
- **markdownlint-cli2** for Markdown
- **Prettier** for CSS, YAML, JSON, and JSONC formatting
- **html-validate** for the generated `_site/**/*.html`

CI runs the same checks in `.github/workflows/ci.yml`.

## Content

- Posts live in `_posts/` and are listed on `/blog/`.
- Books are defined in `_data/books.yml` and rendered on `/books/`.
- Good finds (blogs, videos, threads) are defined in `_data/good_finds.yml`
  and rendered on `/good-finds/`. Empty sections are skipped automatically.
