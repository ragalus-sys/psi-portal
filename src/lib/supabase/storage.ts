import { createSupabaseBrowserClient } from "./client";

const BUCKETS = {
  avatars: "avatars",
  dogImages: "dog-images",
  dogVideos: "dog-videos",
  pedigrees: "pedigrees",
  healthDocuments: "health-documents",
  communityMedia: "community-media",
} as const;

export async function uploadFile(
  bucket: keyof typeof BUCKETS,
  file: File,
  userId: string
): Promise<string | null> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return null;

  const ext = file.name.split(".").pop() || "jpg";
  const fileName = `${userId}/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

  const { data, error } = await supabase.storage
    .from(BUCKETS[bucket])
    .upload(fileName, file, {
      cacheControl: "3600",
      upsert: false,
      contentType: file.type,
    });

  if (error) {
    console.error("Upload error:", error.message);
    return null;
  }

  const { data: urlData } = supabase.storage
    .from(BUCKETS[bucket])
    .getPublicUrl(data.path);

  return urlData.publicUrl;
}

export async function deleteFile(
  bucket: keyof typeof BUCKETS,
  url: string
): Promise<boolean> {
  const supabase = createSupabaseBrowserClient();
  if (!supabase) return false;

  const path = url.split(`${BUCKETS[bucket]}/`)[1];
  if (!path) return false;

  const { error } = await supabase.storage.from(BUCKETS[bucket]).remove([path]);
  return !error;
}
