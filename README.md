# dailydev-github-weekly-digest

Weekly Stack Digest plugin for [daily.dev](https://daily.dev).

Generates a weekly digest of the most relevant daily.dev posts aligned with your repository’s actual tech stack and publishes (or updates) it as a GitHub Discussion.

## Features
- Detects your stack from dependency manifests (`package.json`, `go.mod`, `Cargo.toml`, `requirements.txt`, etc.)
- Fetches relevant posts from daily.dev for the past week
- Groups them by category (Breaking Changes & Migrations, Security, Performance, Developer Experience, etc.)
- Publishes or updates a GitHub Discussion
- Fully configurable via `.dailydev-digest.yml`

## Repository structure
- `SKILL.md` — English agent skill (ready for the daily.dev marketplace)
- `SKILL.pt-BR.md` — Portuguese version of the agent skill
- `.dailydev-digest.yml.example` — Example configuration file
- `.github/workflows/weekly-digest.yml` — GitHub Action skeleton for scheduled runs
- `LICENSE` — MIT License

## Usage
1. Copy `.dailydev-digest.yml.example` to `.dailydev-digest.yml` and adjust as needed.
2. Use the `SKILL.md` with your coding agent, or set up the GitHub Action with a `DAILYDEV_TOKEN` secret.
3. The agent / workflow will read your dependencies, query daily.dev, and post the digest.

## Status
Early stage. The agent skill is ready for submission to the daily.dev plugin marketplace. Implementation of the full automation is in progress.

## License
MIT
