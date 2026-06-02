import Link from "next/link";
import { Megaphone, Plus, Pencil, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getDashboardListings } from "@/lib/server-data";
import { DeleteListingButton } from "./delete-listing-button";

export default async function ListingsPage() {
  const listings = await getDashboardListings();

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Marketplace hodowlany</p>
          <h1 className="text-3xl font-bold">Ogłoszenia</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard/listings/new">
            <Plus className="h-4 w-4" />
            Nowe ogłoszenie
          </Link>
        </Button>
      </div>

      <div className="mt-6 flex max-w-xl items-center gap-2 rounded-lg border bg-card p-2">
        <Search className="ml-2 h-4 w-4 text-muted-foreground" />
        <Input
          className="border-0 shadow-none focus-visible:ring-0"
          placeholder="Szukaj po rasie, mieście lub typie ogłoszenia"
        />
      </div>

      <div className="mt-6 grid gap-4">
        {listings.length ? listings.map((listing) => (
          <article
            key={listing.id}
            className="grid gap-4 rounded-lg border bg-card p-5 lg:grid-cols-[1fr_auto]"
          >
            <div className="flex gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10">
                <Megaphone className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{listing.title}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {listing.type} / {listing.breed} / {listing.city}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 lg:justify-end">
              <span className="rounded-md bg-secondary px-2 py-1 text-sm">
                {listing.status}
              </span>
              <span className="rounded-md bg-accent/10 px-2 py-1 text-sm font-semibold text-accent">
                {listing.price}
              </span>
              <Button asChild variant="outline" size="sm">
                <Link href={`/dashboard/listings/${listing.id}/edit`}>
                  <Pencil className="h-4 w-4" />
                </Link>
              </Button>
              <DeleteListingButton id={listing.id} />
            </div>
          </article>
        )) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
            Nie masz jeszcze ogłoszeń. Dodaj pierwsze ogłoszenie, aby pokazać je
            w publicznej giełdzie.
          </div>
        )}
      </div>
    </main>
  );
}
