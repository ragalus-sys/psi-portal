import { Megaphone, ShieldCheck } from "lucide-react";
import { listings } from "@/lib/demo-data";

export const metadata = {
  title: "Admin Ogłoszenia",
};

export default function AdminListingsPage() {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <section className="px-6 py-10 lg:px-8">
        <p className="text-sm font-medium text-primary">Moderacja</p>
        <h1 className="mt-3 text-4xl font-bold">Ogłoszenia w systemie</h1>
        <div className="mt-6 grid gap-4">
          {listings.map((listing) => (
            <article key={listing.id} className="grid gap-4 rounded-lg border bg-card p-5 lg:grid-cols-[1fr_auto]">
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
              <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-1 text-sm">
                  <ShieldCheck className="h-4 w-4" />
                  {listing.status}
                </span>
                <span className="rounded-md bg-accent/10 px-2 py-1 text-sm font-semibold text-accent">
                  {listing.price}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}