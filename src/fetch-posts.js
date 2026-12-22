/**
 * Fetch relevant posts from daily.dev Public API.
 * Uses real endpoints:
 * - GET /search/posts?q=…&time=week
 * - GET /feeds/tag/{tag} (fallback)
 *
 * Docs: https://api.daily.dev/public/v1/docs/json
 */
const BASE = 'https://api.daily.dev/public/v1';
const DEBUG = process.env.DEBUG === '1' || process.env.DEBUG === 'true';

async function apiGet(path, params, token) {
  const url = new URL(BASE + path);
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      if (v != null) url.searchParams.set(k, String(v));
    }
  }

  if (DEBUG) console.log('[DEBUG] Requesting:', url.toString());

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: 'application/json',
    },
  });

  const text = await res.text();
  if (DEBUG) {
    console.log(`[DEBUG] Status: ${res.status} ${res.statusText}`);
    console.log(`[DEBUG] Body (first 500 chars): ${text.slice(0, 500)}`);
  }

  if (!res.ok) {
    throw new Error(`${res.status} ${res.statusText} ${text.slice(0, 200)}`);
  }

  try {
    return JSON.parse(text);
  } catch (e) {
    throw new Error(`Invalid JSON: ${text.slice(0, 200)}`);
  }
}

function normalizePost(post, fallbackTag) {
  return {
    id: post.id,
    title: post.title || post.headline || '(no title)',
    url: post.permalink || post.url || `https://daily.dev/posts/${post.id}`,
    upvotes: post.upvotes || post.numUpvotes || 0,
    comments: post.comments || post.numComments || 0,
    summary: post.summary || post.description || post.aiSummary || '',
    tags: post.tags || (fallbackTag ? [fallbackTag] : []),
    createdAt: post.createdAt || post.publishedAt,
  };
}

export async function fetchPostsForTags(tags, { lookbackDays = 7, maxPosts = 10, token } = {}) {
  if (!token) throw new Error('DAILYDEV_TOKEN is required');

  const time = lookbackDays <= 1 ? 'day' : lookbackDays <= 7 ? 'week' : lookbackDays <= 30 ? 'month' : 'year';
  const results = [];

  if (DEBUG) console.log('[DEBUG] Tags:', tags, 'time:', time);

  // Primary: keyword search per tag
  for (const tag of tags) {
    try {
      const data = await apiGet('/search/posts', {
        q: tag,
        time,
        limit: 20,
      }, token);

      const posts = data.posts || data.items || data.results || data.data || [];
      if (DEBUG) console.log(`[DEBUG] Search "${tag}" returned ${posts.length} posts. Keys:`, Object.keys(data));

      for (const post of posts) {
        results.push(normalizePost(post, tag));
      }
    } catch (err) {
      console.warn(`Search failed for "${tag}":`, err.message);
    }
  }

  // Fallback: tag feed if search returned little
  if (results.length < 3) {
    if (DEBUG) console.log('[DEBUG] Few results, trying tag feeds...');
    for (const tag of tags) {
      try {
        const data = await apiGet(`/feeds/tag/${encodeURIComponent(tag)}`, {
          limit: 15,
        }, token);

        const posts = data.posts || data.items || data.results || [];
        if (DEBUG) console.log(`[DEBUG] Tag feed "${tag}" returned ${posts.length} posts`);

        for (const post of posts) {
          results.push(normalizePost(post, tag));
        }
      } catch (err) {
        if (DEBUG) console.warn(`[DEBUG] Tag feed failed for "${tag}":`, err.message);
      }
    }
  }

  // Deduplicate + sort by engagement
  const unique = Array.from(new Map(results.map(p => [p.id, p])).values());
  unique.sort((a, b) => (b.upvotes + b.comments * 2) - (a.upvotes + a.comments * 2));

  return unique.slice(0, maxPosts);
}
