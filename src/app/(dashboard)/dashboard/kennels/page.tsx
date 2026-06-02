import Link from "next/link";
import { Building2, CheckCircle2, Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { kennels } from "@/lib/demo-data";

export default function KennelsPage() {
  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Moduł hodowli</p>
          <h1 className="text-3xl font-bold">Profile hodowli</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard/kennels/new">
            <Plus className="h-4 w-4" />
            Dodaj hodowlę
          </Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        {kennels.length > 0 ? kennels.map((kennel) => (
          <div key={kennel.id} className="rounded-lg border bg-card p-5">
            <Link href={`/kennels/${kennel.id}`} className="block">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold">{kennel.name}</h2>
                    <p className="text-sm text-muted-foreground">{kennel.city}</p>
                  </div>
                </div>
                {kennel.verified ? (
                  <span className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-1 text-sm font-semibold text-accent">
                    <CheckCircle2 className="h-4 w-4" />
                    Zweryfikowana
                  </span>
                ) : null}
              </div>
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="rounded-md bg-secondary p-3">
                  <p className="text-xs text-muted-foreground">Psy w hodowli</p>
                  <p className="text-2xl font-bold">{kennel.dogs}</p>
                </div>
                <div className="rounded-md bg-secondary p-3">
                  <p className="text-xs text-muted-foreground">Ocena</p>
                  <p className="text-2xl font-bold">{kennel.rating}</p>
                </div>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {kennel.breeds.map((breed) => (
                  <span key={breed} className="rounded-md border px-2 py-1 text-xs">{breed}</span>
                ))}
              </div>
            </Link>
            <div className="mt-4 flex justify-end gap-2 border-t pt-4">
              <Button asChild variant="outline" size="sm">
                <Link href={`/dashboard/kennels/${kennel.id}/edit`}>
                  <Pencil className="h-4 w-4" />
                  Edytuj
                </Link>
              </Button>
            </div>
          </div>
        )) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground lg:col-span-2">
            Nie masz jeszcze dodanych hodowli. Utwórz pierwszy profil.
          </div>
        )}
      </div>
    </main>
  );
}
