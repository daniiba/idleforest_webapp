import snapshot from '../content/blog/posts.json';
import type { HashnodePost, HashnodePostSummary } from './hashnode-blog';

const posts: (HashnodePost & HashnodePostSummary)[] = snapshot;
const postsBySlug = new Map(posts.map(post => [post.slug, post]));
const summaries: HashnodePostSummary[] = posts.map(({
  title, brief, slug, url, coverImage, publishedAt, readTimeInMinutes,
  views, reactionCount, responseCount, tags,
}) => ({
  title, brief, slug, url, coverImage, publishedAt, readTimeInMinutes,
  views, reactionCount, responseCount, tags,
}));

export async function getBlogPosts({ page, first, cursor }: {
  page: number;
  first: number;
  cursor?: string;
}) {
  if (process.env.BLOG_SOURCE === 'hashnode') {
    const { getHashnodePosts } = await import('./hashnode-blog');
    return getHashnodePosts({ first, cursor });
  }
  const start = (page - 1) * first;
  const end = start + first;
  return {
    posts: summaries.slice(start, end),
    pageInfo: { hasNextPage: end < summaries.length, endCursor: null },
  };
}

export async function getBlogPost(slug: string) {
  if (process.env.BLOG_SOURCE === 'hashnode') {
    const { getHashnodePost } = await import('./hashnode-blog');
    return getHashnodePost(slug);
  }
  return {
    post: postsBySlug.get(slug) ?? null,
    recommendedPosts: summaries.slice(0, 3),
  };
}

export async function getBlogSitemapPosts() {
  if (process.env.BLOG_SOURCE === 'hashnode') {
    const { getHashnodeSitemapPosts } = await import('./hashnode-blog');
    return getHashnodeSitemapPosts();
  }
  return summaries.map(({ slug, publishedAt }) => ({ slug, publishedAt }));
}
