/**
 * Fetch relevant posts from daily.dev Public API.
 * Note: Adjust endpoints according to the latest daily.dev API docs.
 * Requires a personal access token or OAuth token.
 */
export async function fetchPostsForTags(tags, { lookbackDays = 7, maxPosts = 10, token } = {}) {
  if (!token) {
    throw new Error('DAILYDEV_TOKEN is required');
  }

  const since = new Date();
  since.setDate(since.getDate() - lookbackDays);

  // Placeholder — replace with real daily.dev search endpoint when available
  // Example shape based on public API patterns
  const results = [];

  for (const tag of tags) {
    try {
      const url = new URL('https://api.daily.dev/public/v1/posts');
      // Hypothetical query params — verify against actual API
      url.searchParams.set('tag', tag);
      url.searchParams.set('from', since.toISOString());
      url.searchParams.set('limit', '20');

      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
        },
      });

      if (!res.ok) continue;

      const data = await res.json();
      const posts = data.posts || data.items || data || [];

      for (const post of posts) {
        results.push({
          id: post.id,
          title: post.title,
          url: post.url || `https://daily.dev/posts/${post.id}`,
          upvotes: post.upvotes || post.numUpvotes || 0,
          comments: post.comments || post.numComments || 0,
          summary: post.summary || post.description || '',
          tags: post.tags || [tag],
          createdAt: post.createdAt,
        });
      }
    } catch (err) {
      console.warn(`Failed to fetch posts for tag ${tag}:`, err.message);
    }
  }

  // Deduplicate and sort by engagement
  const unique = Array.from(new Map(results.map(p => [p.id, p])).values());
  unique.sort((a, b) => (b.upvotes + b.comments) - (a.upvotes + a.comments));

  return unique.slice(0, maxPosts);
}
