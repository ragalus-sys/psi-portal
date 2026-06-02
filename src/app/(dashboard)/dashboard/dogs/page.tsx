import Link from "next/link";
import { Plus, Search, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { getDashboardDogs } from "@/lib/server-data";

export default async function DogsPage() {
  const dogs = await getDashboardDogs();

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Moduł psów</p>
          <h1 className="text-3xl font-bold">Moje psy</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard/dogs/new">
            <Plus className="h-4 w-4" />
            Nowy profil
          </Link>
        </Button>
      </div>

      <div className="mt-6 flex max-w-xl items-center gap-2 rounded-lg border bg-card p-2">
        <Search className="ml-2 h-4 w-4 text-muted-foreground" />
        <Input
          className="border-0 shadow-none focus-visible:ring-0"
          placeholder="Szukaj po imieniu, rasie lub statusie"
        />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {dogs.length ? dogs.map((dog) => (
          <Link key={dog.id} href={`/dashboard/dogs/${dog.id}`} className="block rounded-lg border bg-card p-5 transition-colors hover:border-primary">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold hover:text-primary transition-colors">{dog.name}</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {dog.breed} / {dog.sex} / {dog.age}
                </p>
              </div>
              <span className="rounded-md bg-primary/10 px-2 py-1 text-sm font-semibold text-primary">
                {dog.score}% match
              </span>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="rounded-md bg-secondary p-3">
                <p className="text-xs text-muted-foreground">Lokalizacja</p>
                <p className="font-medium">{dog.city}</p>
              </div>
              <div className="rounded-md bg-secondary p-3">
                <p className="text-xs text-muted-foreground">Status</p>
                <p className="font-medium">{dog.status}</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {dog.health.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1 rounded-md border px-2 py-1 text-xs"
                >
                  <ShieldCheck className="h-3 w-3 text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </Link>
        )) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground lg:col-span-2">
            Nie masz jeszcze dodanych psów. Utwórz pierwszy profil, aby zacząć
            budować portfolio hodowlane.
          </div>
        )}
      </div>
    </main>
  );
}
