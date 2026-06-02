import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Dog, MapPin, Calendar, Shield, Trophy, Camera, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import type { Database, DogHealthRow, DogTitleRow, DogPhotoRow } from "@/lib/supabase/types";
import { dogs as demoDogs } from "@/lib/demo-data";

type DogRow = Database["public"]["Tables"]["dogs"]["Row"];

interface Props {
  params: Promise<{ id: string }>;
}

async function getDog(id: string): Promise<DogRow | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    const demo = demoDogs.find((d) => d.id === id);
    if (!demo) return null;
    return {
      id: demo.id, owner_id: "", breeder_id: null,
      name: demo.name, kennel_name: null, breed: demo.breed,
      sex: demo.sex === "Reproduktor" ? "male" : "female",
      birth_date: null, country: "Polska", city: demo.city,
      pedigree_number: null, kennel_organization: null,
      color: null, fci_group: null, breeding_status: "available",
      created_at: "",
    };
  }
  const { data } = await supabase.from("dogs").select("*").eq("id", id).maybeSingle();
  return data as DogRow | null;
}

async function getDogHealth(dogId: string): Promise<DogHealthRow[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase.from("dog_health").select("*").eq("dog_id", dogId).order("created_at", { ascending: false });
  return (data || []) as DogHealthRow[];
}

async function getDogTitles(dogId: string): Promise<DogTitleRow[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase.from("dog_titles").select("*").eq("dog_id", dogId).order("created_at", { ascending: false });
  return (data || []) as DogTitleRow[];
}

async function getDogPhotos(dogId: string): Promise<DogPhotoRow[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const { data } = await supabase.from("dog_photos").select("*").eq("dog_id", dogId).order("sort_order", { ascending: true });
  return (data || []) as DogPhotoRow[];
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const dog = await getDog(id);
  if (!dog) return {};
  return {
    title: `${dog.name} - profil psa`,
    description: `Profil psa rasy ${dog.breed} w PSI PORTAL. ${dog.kennel_name ? `Przydomek hodowlany: ${dog.kennel_name}.` : ""}`,
    openGraph: {
      title: `${dog.name} - profil psa`,
      description: `Rasa: ${dog.breed}`,
      url: `/dogs/${dog.id}`,
    },
    alternates: { canonical: `/dogs/${dog.id}` },
  };
}

export default async function DogProfilePage({ params }: Props) {
  const { id } = await params;
  const dog = await getDog(id);
  if (!dog) notFound();

  const health = await getDogHealth(id);
  const titles = await getDogTitles(id);
  const photos = await getDogPhotos(id);

  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "Animal",
    name: dog.name,
    breed: dog.breed,
    gender: dog.sex === "male" ? "Male" : "Female",
    ...(dog.birth_date ? { birthDate: dog.birth_date } : {}),
    ...(dog.city ? { location: dog.city } : {}),
  };

  const sexLabel = dog.sex === "male" ? "Reproduktor" : "Suka hodowlana";

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }} />

      <nav className="border-b bg-secondary/30 text-sm" aria-label="Breadcrumb">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 lg:px-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">PSI PORTAL</Link>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium text-foreground">{dog.name}</span>
        </div>
      </nav>

      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary">{sexLabel}</span>
                <span className="rounded-md bg-secondary px-3 py-1 text-sm text-muted-foreground">{dog.breed}</span>
                {dog.fci_group && (
                  <span className="rounded-md bg-secondary px-3 py-1 text-sm text-muted-foreground">FCI {dog.fci_group}</span>
                )}
              </div>

              <h1 className="mt-4 text-4xl font-bold md:text-5xl">{dog.name}</h1>
              {dog.kennel_name && (
                <p className="mt-1 text-lg text-muted-foreground">{dog.kennel_name}</p>
              )}

              {dog.city && (
                <p className="mt-4 flex items-center gap-2 text-muted-foreground">
                  <MapPin className="h-4 w-4" /> {dog.city}, {dog.country || "Polska"}
                </p>
              )}

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {dog.birth_date && (
                  <div className="flex items-center gap-3 rounded-lg border bg-card p-4">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Data urodzenia</p>
                      <p className="font-medium">{dog.birth_date}</p>
                    </div>
                  </div>
                )}
                {dog.color && (
                  <div className="flex items-center gap-3 rounded-lg border bg-card p-4">
                    <Heart className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Umaszczenie</p>
                      <p className="font-medium">{dog.color}</p>
                    </div>
                  </div>
                )}
              </div>

              {health.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-center gap-2">
                    <Shield className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold">Badania i certyfikaty</h2>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {health.map((h) => (
                      <span key={h.id} className="rounded-md border px-3 py-1.5 text-sm">
                        {h.test_name}: <strong>{h.result}</strong>
                        {h.tested_at ? ` (${h.tested_at})` : ""}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {titles.length > 0 && (
                <div className="mt-8">
                  <div className="flex items-center gap-2">
                    <Trophy className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold">Osiągnięcia</h2>
                  </div>
                  <div className="mt-3 space-y-2">
                    {titles.map((t) => (
                      <div key={t.id} className="rounded-lg border bg-card p-3">
                        <p className="font-medium">{t.title}</p>
                        {t.event && <p className="text-sm text-muted-foreground">{t.event}</p>}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <aside className="space-y-5">
              {photos.length > 0 && (
                <div className="rounded-lg border bg-card p-5">
                  <div className="flex items-center gap-2">
                    <Camera className="h-5 w-5 text-primary" />
                    <h2 className="text-lg font-semibold">Galeria</h2>
                  </div>
                  <div className="mt-4 grid gap-3">
                    {photos.map((p) => (
                      <div key={p.id} className="overflow-hidden rounded-lg">
                        <img src={p.url} alt="" className="w-full object-cover" loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <Button asChild className="w-full">
                <Link href={`/listings?breed=${encodeURIComponent(dog.breed)}`}>
                  Szukaj ogłoszeń rasy {dog.breed}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </aside>
          </div>
        </div>
      </section>

      <section className="bg-secondary/20 px-6 py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex-1">
              <h2 className="text-lg font-semibold">Masz pytania o {dog.name.toLowerCase()}?</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Skontaktuj się z hodowcą lub wyślij zapytanie o krycie przez PSI PORTAL.
              </p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="outline">
                <Link href="/dashboard/dogs">
                  <ArrowLeft className="h-4 w-4" />
                  Dashboard
                </Link>
              </Button>
              <Button asChild>
                <Link href="/auth/register">
                  Załóż konto
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
