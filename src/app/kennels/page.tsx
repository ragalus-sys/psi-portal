import Link from "next/link";
import { Building2, ChevronRight, MapPin, ShieldCheck, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PublicHeader } from "@/components/public-header";
import { getAllKennels } from "@/data/kennels";

export const metadata = {
  title: "Hodowle",
};

export default function KennelsPage() {
  const kennels = getAllKennels();

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="border-b bg-secondary/45">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_420px] lg:items-end">
            <div>
              <p className="text-sm font-medium text-primary">Zweryfikowane profile</p>
              <h1 className="mt-3 text-4xl font-bold">Katalog hodowli psów rasowych</h1>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Publiczny katalog hodowli z ocenami, rasami i szybkim przejściem
                do kontaktu. Mapa Google może wejść jako następny moduł.
              </p>
            </div>
            <div className="rounded-lg border bg-background p-4 shadow-sm">
              <Input placeholder="Szukaj hodowli, rasy lub miasta" />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-5 px-6 py-10 md:grid-cols-2 lg:px-8">
        {kennels.map((kennel) => (
          <article key={kennel.slug} className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-[220px_1fr]">
            <Link href={`/kennels/${kennel.slug}`} className="block h-full min-h-56">
              <img src={kennel.image} alt={kennel.name} className="h-full w-full object-cover" />
            </Link>
            <div className="p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-sm text-accent">
                    <ShieldCheck className="h-4 w-4" />
                    {kennel.verified ? "Zweryfikowana" : "Do weryfikacji"}
                  </div>
                  <Link href={`/kennels/${kennel.slug}`} className="hover:underline">
                    <h2 className="mt-2 text-2xl font-semibold">{kennel.name}</h2>
                  </Link>
                </div>
                <div className="flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-sm font-semibold">
                  <Star className="h-4 w-4 text-primary" />
                  {kennel.rating}
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {kennel.breeds.map((breed) => (
                  <span key={breed} className="rounded-md bg-secondary px-2 py-1 text-xs">
                    {breed}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {kennel.city}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  {kennel.dogs} profili psów
                </span>
              </div>
              <div className="mt-5 flex items-center gap-3">
                <Button asChild variant="outline" size="sm">
                  <Link href={`/kennels/${kennel.slug}`}>
                    Zobacz profil
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="default" size="sm">
                  <Link href="/auth/register">Kontakt</Link>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
