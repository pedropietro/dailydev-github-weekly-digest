# dailydev-github-weekly-digest

Weekly Stack Digest plugin for [daily.dev](https://daily.dev).

Generates a weekly digest of the most relevant daily.dev posts aligned with your repository’s actual tech stack and publishes (or updates) it as a GitHub Discussion.

## Features
- Detects your stack from dependency manifests (`package.json`, `go.mod`, `Cargo.toml`, etc.)
- Fetches relevant posts from daily.dev for the past week
- Groups them by category (Breaking Changes, Security, Performance, DX, etc.)
- Publishes or updates a GitHub Discussion
- Configurable via `.dailydev-digest.yml`

## Files
- `SKILL.md` — Agent skill for coding agents (Claude Code, Codex, Cursor, etc.)
- `.dailydev-digest.yml.example` — Example configuration

## Status
Early stage. SKILL.md is ready for submission to the daily.dev plugin marketplace.

## License
MIT
