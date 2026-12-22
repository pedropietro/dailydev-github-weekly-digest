#!/usr/bin/env node
import { extractStack } from './extract-stack.js';
import { fetchPostsForTags } from './fetch-posts.js';
import { generateDigest } from './generate-digest.js';
import { publishDiscussion } from './publish-discussion.js';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import YAML from 'yaml';
import path from 'node:path';

async function loadConfig(root) {
  const configPath = path.join(root, '.dailydev-digest.yml');
  if (!existsSync(configPath)) return {};
  const raw = await readFile(configPath, 'utf8');
  return YAML.parse(raw) || {};
}

async function main() {
  const token = process.env.DAILYDEV_TOKEN;
  if (!token) {
    console.error('Error: DAILYDEV_TOKEN environment variable is required');
    process.exit(1);
  }

  // Allow overriding the repo root (useful for testing against another checkout)
  const repoRoot = process.env.REPO_ROOT || process.cwd();
  const config = await loadConfig(repoRoot);

  const lookbackDays = config.content?.lookback_days ?? 7;
  const maxPosts = config.content?.max_posts ?? 10;

  console.log('Extracting stack from', repoRoot);
  const tags = await extractStack(repoRoot);
  console.log('Detected tags:', tags.join(', ') || '(none)');

  if (!tags.length) {
    console.log('No stack detected. Exiting.');
    return;
  }

  console.log('Fetching posts from daily.dev...');
  const posts = await fetchPostsForTags(tags, { lookbackDays, maxPosts, token });
  console.log(`Found ${posts.length} posts`);

  const digest = generateDigest(posts);
  console.log('\n' + digest);

  // Publish to Discussions if GITHUB_TOKEN and repo info are available
  const ghToken = process.env.GITHUB_TOKEN;
  const owner = process.env.GITHUB_REPOSITORY_OWNER || process.env.REPO_OWNER;
  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1] || process.env.REPO_NAME;

  if (ghToken && owner && repo && posts.length > 0) {
    try {
      const now = new Date();
      const title = `Weekly Stack Digest – ${now.toLocaleDateString('en-GB')}`;
      const result = await publishDiscussion({
        owner,
        repo,
        title,
        body: digest,
        token: ghToken,
      });
      console.log('\nPublished Discussion:', result.url);
    } catch (err) {
      console.warn('Could not publish Discussion:', err.message);
    }
  } else {
    console.log('\nSkipping Discussion publish (missing GITHUB_TOKEN, owner/repo, or no posts).');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
