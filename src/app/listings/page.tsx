import Link from "next/link";
import { ArrowRight, MapPin, ShieldCheck } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { ListingSearch } from "@/components/listing-search";
import { getPublicListings } from "@/lib/server-data";

export const metadata = {
  title: "Ogłoszenia",
};

export default async function ListingsPage() {
  const listings = await getPublicListings();

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="border-b bg-secondary/45">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-sm font-medium text-primary">Giełda hodowlana</p>
              <h1 className="mt-3 text-4xl font-bold">Ogłoszenia psów rasowych</h1>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Przeglądaj reproduktory, planowane mioty i zweryfikowane profile
                hodowlane. Wyszukaj po rasie, mieście lub typie ogłoszenia.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <ListingSearch listings={listings} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
        <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {listings.length ? (
            listings.map((listing) => (
              <Link
                key={listing.id}
                href={`/listings/${listing.id}`}
                className="overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-md"
              >
                <img
                  src={listing.image}
                  alt=""
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-medium text-primary">{listing.type}</p>
                      <h2 className="mt-1 text-xl font-semibold">{listing.title}</h2>
                    </div>
                    <span className="shrink-0 rounded-md bg-secondary px-2 py-1 text-xs font-medium">
                      {listing.status}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
                    <span>{listing.breed}</span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {listing.city}
                    </span>
                  </div>
                  <div className="mt-5 flex items-center justify-between gap-4">
                    <p className="text-lg font-bold">{listing.price}</p>
                    <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                      Szczegóły
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))
          ) : (
            <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground md:col-span-2 xl:col-span-3">
              Brak aktywnych ogłoszeń.
            </div>
          )}
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-lg border bg-card p-5">
          <ShieldCheck className="h-5 w-5 text-accent" />
          <p className="text-sm text-muted-foreground">
            Ogłoszenia łączone z dokumentami zdrowia, statusem weryfikacji i systemem wiadomości.
          </p>
        </div>
      </section>
    </main>
  );
}
