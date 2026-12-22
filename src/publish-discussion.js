/**
 * Publish or update a GitHub Discussion with the digest.
 * Requires GITHUB_TOKEN with discussions:write permission.
 * 
 * Note: Creating Discussions via REST is limited. This uses the GraphQL API.
 */
export async function publishDiscussion({
  owner,
  repo,
  title,
  body,
  category = 'General',
  token = process.env.GITHUB_TOKEN,
}) {
  if (!token) throw new Error('GITHUB_TOKEN is required to publish Discussions');

  // First, get the repository ID and category ID via GraphQL
  const query = `
    query($owner: String!, $repo: String!) {
      repository(owner: $owner, name: $repo) {
        id
        discussionCategories(first: 20) {
          nodes { id name }
        }
      }
    }
  `;

  const headers = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  };

  const repoRes = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables: { owner, repo } }),
  });

  const repoData = await repoRes.json();
  const repository = repoData.data?.repository;
  if (!repository) throw new Error('Could not find repository or access Discussions');

  const categoryNode = repository.discussionCategories.nodes.find(
    c => c.name.toLowerCase() === category.toLowerCase()
  ) || repository.discussionCategories.nodes[0];

  if (!categoryNode) throw new Error('No Discussion category found');

  // Create the discussion
  const mutation = `
    mutation($repoId: ID!, $categoryId: ID!, $title: String!, $body: String!) {
      createDiscussion(input: {
        repositoryId: $repoId
        categoryId: $categoryId
        title: $title
        body: $body
      }) {
        discussion { id url }
      }
    }
  `;

  const createRes = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      query: mutation,
      variables: {
        repoId: repository.id,
        categoryId: categoryNode.id,
        title,
        body,
      },
    }),
  });

  const createData = await createRes.json();
  if (createData.errors) {
    throw new Error(createData.errors.map(e => e.message).join('; '));
  }

  return createData.data.createDiscussion.discussion;
}
