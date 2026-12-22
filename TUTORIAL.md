# Weekly Stack Digest — Installation & Usage Tutorial

This guide shows how to install and use the **Weekly Stack Digest** for daily.dev.

## What it does

The tool reads your repository’s dependency files, finds relevant posts from daily.dev from the last week, and generates a markdown digest grouped by category (Breaking Changes, Security, Performance, etc.).

## Prerequisites

- Node.js 18 or higher
- A daily.dev personal access token
- (Optional) GitHub token if you want to publish Discussions automatically later

## 1. Installation

### Option A — Clone the repository

```bash
git clone https://github.com/pedropietro/dailydev-github-weekly-digest.git
cd dailydev-github-weekly-digest
npm install
```

### Option B — Use as a local tool

After cloning and installing, you can run it from any repository:

```bash
node /path/to/dailydev-github-weekly-digest/src/index.js
```

## 2. Get a daily.dev token

1. Go to [daily.dev](https://daily.dev) and sign in.
2. Open Settings → API / Personal Access Tokens (or follow the Public API docs).
3. Create a token and copy it.

## 3. Basic usage

```bash
export DAILYDEV_TOKEN=your_token_here
npm run digest
```

Or directly:

```bash
DAILYDEV_TOKEN=your_token_here node src/index.js
```

The script will:
1. Detect technologies from `package.json`, `go.mod`, `Cargo.toml`, etc.
2. Fetch matching posts from daily.dev
3. Print a ready-to-use markdown digest to the terminal

## 4. Configuration (optional)

Copy the example config:

```bash
cp .dailydev-digest.yml.example .dailydev-digest.yml
```

Edit `.dailydev-digest.yml` to change:
- Number of posts
- Lookback days
- Categories
- Minimum upvotes

## 5. Using with a coding agent (Claude Code, Cursor, Codex, etc.)

1. Point your agent to the `SKILL.md` file in this repository.
2. Or install it via the daily.dev community marketplace (once submitted).
3. Ask the agent: “Generate this week’s stack digest”.

## 6. GitHub Action (scheduled)

The repository includes a workflow skeleton at `.github/workflows/weekly-digest.yml`.

To enable it:
1. Add a repository secret named `DAILYDEV_TOKEN`.
2. Adjust the cron schedule if needed.
3. Complete the TODO in the workflow to call the script.

## Example output

```markdown
# Weekly Stack Digest – Week of 22/12

Automatic digest based on this repository’s dependencies and the most relevant posts from daily.dev.

## Breaking Changes & Migrations
- [Post title](https://daily.dev/posts/...) — short summary · ↑ 42 · 💬 15

## Security
- ...
```

## Troubleshooting

- **No tags detected**: Make sure you run the command inside a repository that has dependency files.
- **API errors**: Confirm your `DAILYDEV_TOKEN` is valid and has the necessary permissions.
- **Empty digest**: Try increasing `lookback_days` in the config.

## Next steps

- Submit the plugin to the daily.dev marketplace using the `SKILL.md`.
- Extend `src/fetch-posts.js` with the exact daily.dev API endpoints.
- Add automatic posting to GitHub Discussions.

---

For the Portuguese version, see [TUTORIAL.pt-BR.md](TUTORIAL.pt-BR.md).
