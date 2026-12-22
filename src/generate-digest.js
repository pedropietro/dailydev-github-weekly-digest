/**
 * Generate the Weekly Stack Digest markdown from posts.
 */
export function generateDigest(posts, { weekLabel } = {}) {
  const now = new Date();
  const label = weekLabel || now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });

  if (!posts.length) {
    return `# Weekly Stack Digest – Week of ${label}\n\nNo relevant posts found for your stack this week.\n`;
  }

  // Simple categorization heuristics
  const categories = {
    'Breaking Changes & Migrations': [],
    'Security': [],
    'Performance': [],
    'Developer Experience': [],
    'Other highlights': [],
  };

  for (const post of posts) {
    const text = `${post.title} ${post.summary}`.toLowerCase();
    if (text.includes('breaking') || text.includes('migration') || text.includes('upgrade')) {
      categories['Breaking Changes & Migrations'].push(post);
    } else if (text.includes('security') || text.includes('vulnerability') || text.includes('cve')) {
      categories['Security'].push(post);
    } else if (text.includes('performance') || text.includes('faster') || text.includes('optimize')) {
      categories['Performance'].push(post);
    } else if (text.includes('dx') || text.includes('developer experience') || text.includes('tooling')) {
      categories['Developer Experience'].push(post);
    } else {
      categories['Other highlights'].push(post);
    }
  }

  let md = `# Weekly Stack Digest – Week of ${label}\n\n`;
  md += `Automatic digest based on this repository’s dependencies and the most relevant posts from [daily.dev](https://daily.dev).\n\n`;

  for (const [name, items] of Object.entries(categories)) {
    if (!items.length) continue;
    md += `## ${name}\n`;
    for (const post of items) {
      const summary = post.summary ? post.summary.slice(0, 120) + (post.summary.length > 120 ? '…' : '') : '';
      md += `- [${post.title}](${post.url}) — ${summary} · ↑ ${post.upvotes} · 💬 ${post.comments}\n`;
    }
    md += '\n';
  }

  md += `---\n*Generated automatically · Configure via \`.dailydev-digest.yml\` · Powered by daily.dev*\n`;

  return md;
}
