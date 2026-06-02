import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { listings as demoListings } from "@/lib/demo-data";
import type { Database } from "@/lib/supabase/types";
import { SendRequestButton } from "./send-request-button";

type ListingRow = Database["public"]["Tables"]["listings"]["Row"];
type DogRow = Database["public"]["Tables"]["dogs"]["Row"];

const typeLabels: Record<string, string> = {
  stud: "Reproduktor",
  female: "Suka hodowlana",
  litter: "Planowany miot",
  puppy: "Szczenięta",
  adoption: "Adopcja",
};

const statusLabels: Record<string, string> = {
  active: "Aktywne",
  published: "Opublikowane",
  draft: "Szkic",
};

function formatPrice(cents: number | null) {
  if (!cents) return "Zapytaj o cenę";
  return `${(cents / 100).toLocaleString("pl-PL")} PLN`;
}

export default async function ListingDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createSupabaseServerClient();

  let listing: ListingRow | null = null;
  let dog: DogRow | null = null;

  if (supabase) {
    const { data: listingData } = await supabase
      .from("listings")
      .select("*")
      .eq("id", id)
      .single();
    listing = listingData as ListingRow | null;

    if (listing?.dog_id) {
      const { data: dogData } = await supabase
        .from("dogs")
        .select("*")
        .eq("id", listing.dog_id)
        .single();
      dog = dogData as DogRow | null;
    }
  } else {
    const demo = demoListings.find((l) => l.id === id);
    if (!demo) notFound();
    listing = {
      id: demo.id,
      owner_id: "",
      dog_id: null,
      type: "stud",
      title: demo.title,
      description: null,
      price_cents: null,
      currency: "PLN",
      status: "active",
      created_at: new Date().toISOString(),
    };

    const demoDog = await import("@/lib/demo-data").then((m) =>
      m.dogs.find((d) => d.name.includes("Rex"))
    );
    if (demoDog) {
      dog = {
        id: demoDog.id,
        owner_id: "",
        breeder_id: null,
        name: demoDog.name,
        kennel_name: null,
        breed: demoDog.breed,
        sex: demoDog.sex === "Reproduktor" ? "male" : "female",
        birth_date: null,
        country: "Polska",
        city: demoDog.city,
        pedigree_number: null,
        kennel_organization: null,
        color: null,
        fci_group: null,
        breeding_status: "available",
        created_at: new Date().toISOString(),
      };
    }
  }

  if (!listing) notFound();

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-4xl px-6 py-10 lg:px-8">
        <Button asChild variant="ghost" className="mb-6 px-0">
          <Link href="/listings">
            <ArrowLeft className="h-4 w-4" />
            Wróć do ogłoszeń
          </Link>
        </Button>

        <div className="rounded-lg border bg-card p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-primary">
                {typeLabels[listing.type] || listing.type}
              </p>
              <h1 className="mt-1 text-3xl font-bold">{listing.title}</h1>
            </div>
            <span className="rounded-md bg-secondary px-3 py-1 text-sm font-medium">
              {statusLabels[listing.status] || listing.status}
            </span>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {dog?.breed ? (
              <div className="rounded-lg bg-secondary/50 p-4">
                <p className="text-xs text-muted-foreground">Rasa</p>
                <p className="mt-1 font-medium">{dog.breed}</p>
              </div>
            ) : null}
            {dog?.city ? (
              <div className="rounded-lg bg-secondary/50 p-4">
                <p className="text-xs text-muted-foreground">Lokalizacja</p>
                <p className="mt-1 font-medium inline-flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {dog.city}
                </p>
              </div>
            ) : null}
            <div className="rounded-lg bg-secondary/50 p-4">
              <p className="text-xs text-muted-foreground">Cena</p>
              <p className="mt-1 text-xl font-bold">{formatPrice(listing.price_cents)}</p>
            </div>
          </div>

          {listing.description ? (
            <div className="mt-6">
              <h2 className="text-lg font-semibold">Opis</h2>
              <p className="mt-2 whitespace-pre-wrap text-muted-foreground">
                {listing.description}
              </p>
            </div>
          ) : null}

          {dog ? (
            <div className="mt-8 rounded-lg border bg-secondary/30 p-5">
              <h2 className="text-lg font-semibold">O psie</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-muted-foreground">Imię</p>
                  <p className="font-medium">{dog.name}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Płeć</p>
                  <p className="font-medium">
                    {dog.sex === "male" ? "Reproduktor" : "Suka hodowlana"}
                  </p>
                </div>
                {dog.pedigree_number ? (
                  <div>
                    <p className="text-xs text-muted-foreground">Nr rodowodu</p>
                    <p className="font-medium">{dog.pedigree_number}</p>
                  </div>
                ) : null}
                {dog.kennel_organization ? (
                  <div>
                    <p className="text-xs text-muted-foreground">Organizacja</p>
                    <p className="font-medium">{dog.kennel_organization}</p>
                  </div>
                ) : null}
              </div>
            </div>
          ) : null}

          <div className="mt-8 flex flex-wrap gap-3">
            {dog && listing.owner_id ? (
              <SendRequestButton
                targetDogId={dog.id}
                targetOwnerId={listing.owner_id}
                listingType={listing.type}
              />
            ) : (
              <Button asChild>
                <Link href="/auth/register">
                  Skontaktuj się z hodowcą
                </Link>
              </Button>
            )}
            {dog ? (
              <Button asChild variant="outline">
                <Link href={`/dogs/${dog.id}`}>
                  Zobacz profil psa
                </Link>
              </Button>
            ) : null}
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-lg border bg-accent/5 p-4 text-sm text-muted-foreground">
            <ShieldCheck className="h-5 w-5 text-accent" />
            Aby wysłać zapytanie lub skontaktować się z hodowcą, załóż darmowe konto.
          </div>
        </div>
      </section>
    </main>
  );
}
