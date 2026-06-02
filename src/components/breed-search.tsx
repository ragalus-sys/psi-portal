"use client";

import { useRef, type FormEvent } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export function BreedSearch() {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleInput() {
    const q = inputRef.current?.value?.toLowerCase() ?? "";
    document.querySelectorAll("[data-breed]").forEach((el) => {
      const name = el.getAttribute("data-breed") ?? "";
      (el as HTMLElement).style.display = name.includes(q) ? "" : "none";
    });
  }

  return (
    <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
      <Input
        ref={inputRef}
        placeholder="Szukaj rasy..."
        className="pl-9"
        onInput={handleInput}
      />
    </div>
  );
}
