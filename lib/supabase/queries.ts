import { getSupabaseClient } from "./client";
import {
  SUPABASE_PROJECT_ID,
  type Post,
  type PostMetadata,
  type PostSummary,
} from "./types";

const POST_SUMMARY_COLUMNS =
  "id, project_id, slug, title, directory, position, metadata, is_published, created_at, updated_at";

const POST_FULL_COLUMNS =
  "id, project_id, slug, title, content, directory, position, metadata, is_published, created_at, updated_at";

function normalizeMetadata(raw: unknown): PostMetadata {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return {};
  }
  return raw as PostMetadata;
}

function normalizeSummary(row: any): PostSummary {
  return {
    id: String(row.id),
    project_id: String(row.project_id ?? SUPABASE_PROJECT_ID),
    slug: String(row.slug),
    title: String(row.title ?? ""),
    directory: String(row.directory ?? ""),
    position: typeof row.position === "number" ? row.position : 0,
    metadata: normalizeMetadata(row.metadata),
    is_published: Boolean(row.is_published),
    created_at: String(row.created_at ?? ""),
    updated_at: String(row.updated_at ?? ""),
  };
}

function normalizePost(row: any): Post {
  return {
    ...normalizeSummary(row),
    content: String(row.content ?? ""),
  };
}

export async function fetchPublishedPosts(
  directory?: string,
): Promise<PostSummary[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return [];

  let query = supabase
    .from("posts")
    .select(POST_SUMMARY_COLUMNS)
    .eq("project_id", SUPABASE_PROJECT_ID)
    .eq("is_published", true)
    .order("position", { ascending: true })
    .order("updated_at", { ascending: false });

  if (directory !== undefined) {
    query = query.eq("directory", directory);
  }

  const { data, error } = await query;

  if (error) {
    console.error("[supabase] Failed to fetch published posts:", error.message);
    return [];
  }

  return (data ?? []).map(normalizeSummary);
}

export async function fetchPostBySlug(slug: string): Promise<Post | null> {
  const supabase = getSupabaseClient();
  if (!supabase || !slug) return null;

  const { data, error } = await supabase
    .from("posts")
    .select(POST_FULL_COLUMNS)
    .eq("project_id", SUPABASE_PROJECT_ID)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error) {
    console.error(`[supabase] Failed to fetch post "${slug}":`, error.message);
    return null;
  }

  if (!data) return null;
  return normalizePost(data);
}
