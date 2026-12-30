import type { BlogPost } from "@sendary/docs";
import { fetchPostBySlug, fetchPublishedPosts } from "./supabase/queries";
import { formatPostDate, type PostSummary } from "./supabase/types";

function parseTags(raw?: string): string[] | undefined {
  if (!raw) return undefined;
  const tags = raw
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
  return tags.length > 0 ? tags : undefined;
}

export function mapSupabasePostToBlogPost(post: PostSummary): BlogPost {
  const metadata = post.metadata ?? {};
  const category = metadata.category || post.directory || undefined;
  const date = metadata.date || formatPostDate(post.created_at);

  return {
    slug: post.slug,
    title: post.title,
    description: metadata.description ?? "",
    category,
    date,
    directory: post.directory || undefined,
    position: post.position,
    updatedAt: post.updated_at,
    tags: parseTags(metadata.tags),
    author: metadata.author ? { name: metadata.author } : undefined,
    readTime: metadata.readTime || metadata.read_time || undefined,
    pinned: metadata.pinned === "true",
    featured: metadata.featured === "true",
  };
}

export function getBlogSlug(post: BlogPost): string {
  return post.slug || post.date;
}

export function findBlogPostInList(
  posts: BlogPost[],
  slug: string,
): {
  post: BlogPost | null;
  previousPost: BlogPost | null;
  nextPost: BlogPost | null;
  index: number;
} {
  const index = posts.findIndex((post) => getBlogSlug(post) === slug);

  return {
    post: index === -1 ? null : posts[index],
    previousPost: index > 0 ? posts[index - 1] : null,
    nextPost: index !== -1 && index < posts.length - 1 ? posts[index + 1] : null,
    index,
  };
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  const posts = await fetchPublishedPosts();
  return posts.map(mapSupabasePostToBlogPost);
}

export async function fetchBlogPostDetail(slug: string): Promise<{
  post: BlogPost | null;
  content: string | null;
  previousPost: BlogPost | null;
  nextPost: BlogPost | null;
}> {
  const [rawPost, allRawPosts] = await Promise.all([
    fetchPostBySlug(slug),
    fetchPublishedPosts(),
  ]);

  const allPosts = allRawPosts.map(mapSupabasePostToBlogPost);
  const { post: listedPost, previousPost, nextPost } = findBlogPostInList(
    allPosts,
    slug,
  );

  if (!rawPost) {
    return {
      post: null,
      content: null,
      previousPost: null,
      nextPost: null,
    };
  }

  return {
    post: listedPost ?? mapSupabasePostToBlogPost(rawPost),
    content: rawPost.content,
    previousPost,
    nextPost,
  };
}
