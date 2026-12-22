# Weekly Stack Digest — Installation & Usage Tutorial

This guide shows how to install and use the **Weekly Stack Digest** for daily.dev.

## What it does

The tool reads your repository’s dependency files, finds relevant posts from daily.dev from the last week, and generates a markdown digest grouped by category. It can also publish the digest as a GitHub Discussion.

## Prerequisites

- Node.js 18 or higher
- A daily.dev personal access token
- A GitHub repository with Discussions enabled

## 1. Local installation

```bash
git clone https://github.com/pedropietro/dailydev-github-weekly-digest.git
cd dailydev-github-weekly-digest
npm install
```

```bash
export DAILYDEV_TOKEN=your_token_here
npm run digest
```

## 2. Recommended: GitHub Action in the target repository

The workflow must live **in the repository where the Discussion should appear** (the default `GITHUB_TOKEN` cannot create Discussions in other repositories).

### Steps

1. Enable Discussions on the target repository and create at least one category (e.g. General).
2. Add the repository secret `DAILYDEV_TOKEN`.
3. Create `.github/workflows/weekly-digest.yml` with the following content:

```yaml
name: Weekly Stack Digest

on:
  schedule:
    - cron: '0 12 * * 1'  # Every Monday at 12:00 UTC
  workflow_dispatch:

jobs:
  digest:
    runs-on: ubuntu-latest
    permissions:
      discussions: write
      contents: read

    steps:
      - name: Checkout this repository (stack source)
        uses: actions/checkout@v4
        with:
          path: target-repo

      - name: Checkout digest tool
        uses: actions/checkout@v4
        with:
          repository: pedropietro/dailydev-github-weekly-digest
          path: digest-tool

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install dependencies
        working-directory: digest-tool
        run: npm install

      - name: Generate and publish digest
        working-directory: digest-tool
        env:
          DAILYDEV_TOKEN: ${{ secrets.DAILYDEV_TOKEN }}
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          REPO_ROOT: ${{ github.workspace }}/target-repo
          REPO_OWNER: ${{ github.repository_owner }}
          REPO_NAME: ${{ github.event.repository.name }}
        run: node src/index.js
```

4. Trigger the workflow manually from the Actions tab to test.

## 3. Configuration (optional)

Copy `.dailydev-digest.yml.example` to `.dailydev-digest.yml` in the target repository to customize number of posts, lookback days, categories, etc.

## Troubleshooting

- **No Discussion category found**: Enable Discussions and create a category.
- **Permission errors**: Make sure the workflow runs in the same repository where the Discussion is created.
- **Empty digest**: Check that dependency files exist and the `DAILYDEV_TOKEN` is valid.

---

For the Portuguese version, see [TUTORIAL.pt-BR.md](TUTORIAL.pt-BR.md).
