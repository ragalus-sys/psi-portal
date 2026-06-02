"use client";

import { useState } from "react";
import { Upload, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { uploadFile } from "@/lib/supabase/storage";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

type UploadButtonProps = {
  bucket: "dogImages" | "avatars" | "healthDocuments" | "pedigrees" | "communityMedia";
  onUploaded: (url: string) => void;
  label?: string;
};

export function UploadButton({ bucket, onUploaded, label = "Wybierz plik" }: UploadButtonProps) {
  const [uploading, setUploading] = useState(false);

  async function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      alert("Skonfiguruj Supabase, aby przesyłać pliki.");
      return;
    }

    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      alert("Zaloguj się, aby przesłać plik.");
      return;
    }

    setUploading(true);
    const url = await uploadFile(bucket, file, user.id);
    setUploading(false);

    if (url) {
      onUploaded(url);
    } else {
      alert("Błąd przesyłania pliku.");
    }

    e.target.value = "";
  }

  return (
    <Button variant="outline" size="sm" disabled={uploading} className="relative">
      {uploading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Upload className="h-4 w-4" />
      )}
      {uploading ? "Przesyłanie..." : label}
      <input
        type="file"
        accept="image/*"
        className="absolute inset-0 cursor-pointer opacity-0"
        onChange={handleChange}
        disabled={uploading}
      />
    </Button>
  );
}
