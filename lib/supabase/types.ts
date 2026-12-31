export const SUPABASE_PROJECT_URL = "https://kcshmdnmzejkyuuhqodr.supabase.co";
export const SUPABASE_PROJECT_ID = "6984e4c4-8873-460e-a248-ee1836050660";
export const SUPABASE_PROJECT_SLUG = "sendary";
export const SUPABASE_IMAGE_STORAGE_BASE = `https://kcshmdnmzejkyuuhqodr.supabase.co/storage/v1/object/public/images/${SUPABASE_PROJECT_ID}`;

export interface PostMetadata {
  description?: string;
  category?: string;
  date?: string;
  pinned?: string;
  tags?: string;
  author?: string;
  readTime?: string;
  read_time?: string;
  [key: string]: string | undefined;
}

export interface Post {
  id: string;
  project_id: string;
  slug: string;
  title: string;
  content: string;
  directory: string;
  position: number;
  metadata: PostMetadata;
  is_published: boolean;
  created_at: string;
  updated_at: string;
}

export type PostSummary = Omit<Post, "content">;

export function formatPostDate(isoDate?: string): string {
  if (!isoDate) return "";
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return isoDate.slice(0, 10);
  const year = String(date.getUTCFullYear()).slice(-2);
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function resolvePostImage(image?: string): string | undefined {
  if (!image) return undefined;
  if (
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("/")
  ) {
    return image;
  }
  const cleanPath = image.replace(/^\/+/, "");
  return `${SUPABASE_IMAGE_STORAGE_BASE}/${cleanPath}`;
}
