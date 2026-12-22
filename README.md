# dailydev-github-weekly-digest

Weekly Stack Digest plugin for [daily.dev](https://daily.dev).

Generates a weekly digest of the most relevant daily.dev posts aligned with your repository’s actual tech stack and publishes (or updates) it as a GitHub Discussion.

## Tutorials
- [English tutorial](TUTORIAL.md) — Installation and usage
- [Tutorial em português](TUTORIAL.pt-BR.md) — Instalação e utilização

## Features
- Detects your stack from dependency manifests (`package.json`, `go.mod`, `Cargo.toml`, `requirements.txt`, etc.)
- Fetches relevant posts from daily.dev for the past week
- Groups them by category (Breaking Changes & Migrations, Security, Performance, Developer Experience, etc.)
- Publishes or updates a GitHub Discussion
- Fully configurable via `.dailydev-digest.yml`

## Repository structure
- `SKILL.md` — English agent skill (ready for the daily.dev marketplace)
- `SKILL.pt-BR.md` — Portuguese version of the agent skill
- `TUTORIAL.md` / `TUTORIAL.pt-BR.md` — Installation and usage guides
- `README.pt-BR.md` — Portuguese README
- `.dailydev-digest.yml.example` — Example configuration file
- `.github/workflows/weekly-digest.yml` — GitHub Action skeleton for scheduled runs
- `src/` — Node.js implementation
  - `src/index.js` — CLI entry point
  - `src/extract-stack.js` — Detects tech stack from manifests
  - `src/fetch-posts.js` — Queries daily.dev API
  - `src/generate-digest.js` — Builds the markdown digest
- `LICENSE` — MIT License

## Quick start

```bash
npm install
export DAILYDEV_TOKEN=your_token_here
npm run digest
```

See the [English tutorial](TUTORIAL.md) for detailed instructions.

## Status
Early stage. The agent skill is ready for submission to the daily.dev plugin marketplace. The Node.js scripts provide a working foundation (API endpoints may need adjustment against the latest daily.dev Public API).

## License
MIT
