# dailydev-github-weekly-digest

Weekly Stack Digest plugin for [daily.dev](https://daily.dev).

Generates a weekly digest of the most relevant daily.dev posts aligned with your repository’s actual tech stack and publishes it as a GitHub Discussion.

## Tutorials
- [English tutorial](TUTORIAL.md) — Installation and usage
- [Tutorial em português](TUTORIAL.pt-BR.md) — Instalação e utilização

## Features
- Detects your stack from dependency manifests (`package.json`, `pom.xml`, `go.mod`, `Cargo.toml`, `requirements.txt`, etc.)
- Fetches relevant posts from daily.dev for the past week
- Groups them by category (Security, Performance, Breaking Changes, etc.)
- Publishes a GitHub Discussion in the target repository
- Fully configurable via `.dailydev-digest.yml`

## Recommended setup (GitHub Action)

The workflow must run **inside the repository where you want the Discussion to be created** (so the default `GITHUB_TOKEN` has permission).

1. Copy `.github/workflows/weekly-digest.yml` into your target repository.
2. Add the secret `DAILYDEV_TOKEN` in that repository.
3. Enable Discussions on the repository (at least one category).
4. Trigger the workflow manually or wait for the weekly schedule.

See the [tutorial](TUTORIAL.md) for the exact workflow content.

## Repository structure
- `SKILL.md` — English agent skill (ready for the daily.dev marketplace)
- `SKILL.pt-BR.md` — Portuguese version of the agent skill
- `TUTORIAL.md` / `TUTORIAL.pt-BR.md` — Installation and usage guides
- `README.pt-BR.md` — Portuguese README
- `.dailydev-digest.yml.example` — Example configuration file
- `.github/workflows/weekly-digest.yml` — Example workflow (adapt for target repo)
- `src/` — Node.js implementation

## Quick start (local)

```bash
npm install
export DAILYDEV_TOKEN=your_token_here
npm run digest
```

## Status
Working end-to-end: stack detection → daily.dev API → markdown digest → GitHub Discussion.

## License
MIT
