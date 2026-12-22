#!/usr/bin/env node
import { extractStack } from './extract-stack.js';
import { fetchPostsForTags } from './fetch-posts.js';
import { generateDigest } from './generate-digest.js';
import { readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import YAML from 'yaml';

async function loadConfig(root = process.cwd()) {
  const configPath = `${root}/.dailydev-digest.yml`;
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

  const config = await loadConfig();
  const lookbackDays = config.content?.lookback_days ?? 7;
  const maxPosts = config.content?.max_posts ?? 10;

  console.log('Extracting stack from repository...');
  const tags = await extractStack();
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

  // TODO: Post to GitHub Discussions using GITHUB_TOKEN
  // For now we just print the markdown
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
