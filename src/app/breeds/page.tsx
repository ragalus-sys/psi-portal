import Link from "next/link";
import { ArrowRight, ChevronRight, Dog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { BreedSearch } from "@/components/breed-search";
import { getAllBreeds, getAlphabeticalIndex, getBreedImage } from "@/data/breeds";

export const metadata = {
  title: "Rasy psów",
  description:
    "Alfabetyczny spis wszystkich ras psów uznanych przez FCI. Ponad 180 ras z opisami, zdjęciami i danymi hodowlanymi. Znajdź informacje o swojej rasie.",
  keywords: [
    "rasy psów",
    "spis ras psów",
    "alfabetyczny spis psów",
    "FCI rasy psów",
    "wszystkie rasy psów",
    "psy rasowe",
    "katalog ras psów",
    "opisy ras psów",
  ],
  openGraph: {
    title: "Rasy psów - alfabetyczny spis | PSI PORTAL",
    description:
      "Ponad 180 ras psów uznanych przez FCI w jednym miejscu. Opisy, temperament, dane hodowlane.",
    url: "/breeds",
  },
};

const fciGroupNames: Record<number, string> = {
  1: "Psy pasterskie",
  2: "Molosy i sznaucery",
  3: "Terriery",
  4: "Jamniki",
  5: "Szpice",
  6: "Gończe",
  7: "Wyżły",
  8: "Aportery",
  9: "Ozdobne",
  10: "Charty",
};

export default function BreedsPage() {
  const allBreeds = getAllBreeds();
  const letters = getAlphabeticalIndex();

  const groupedByLetter = letters.map((letter) => ({
    letter,
    breeds: allBreeds
      .filter((b) => b.name[0].toUpperCase() === letter)
      .sort((a, b) => a.name.localeCompare(b.name, "pl")),
  }));

  const totalBreeds = allBreeds.length;

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />

      <section className="border-b bg-secondary/45">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_380px] lg:items-end">
            <div>
              <p className="text-sm font-medium text-primary">Katalog FCI</p>
              <h1 className="mt-3 text-4xl font-bold">Rasy psów</h1>
              <p className="mt-4 max-w-3xl text-muted-foreground">
                Alfabetyczny spis {totalBreeds} ras psów uznanych przez
                Międzynarodową Federację Kynologiczną (FCI). Kliknij w rasę,
                aby poznać jej opis, temperament, dane hodowlane i historię.
              </p>
            </div>
            <div className="rounded-lg border bg-background p-4 shadow-sm">
              <BreedSearch />
              <p className="mt-3 text-xs text-muted-foreground">
                Wpisz nazwę rasy, aby filtrować listę
              </p>
            </div>
          </div>
        </div>
      </section>

      <nav className="sticky top-16 z-30 border-b bg-background/95 backdrop-blur" aria-label="Indeks alfabetyczny">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-1 px-6 py-3 lg:px-8">
          {letters.map((letter) => (
            <a
              key={letter}
              href={`#letter-${letter}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
            >
              {letter}
            </a>
          ))}
        </div>
      </nav>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="grid gap-8">
          {groupedByLetter.map(({ letter, breeds }) => (
            <div key={letter} id={`letter-${letter}`}>
              <h2 className="sticky top-32 z-20 border-b bg-background py-3 text-3xl font-bold text-primary">
                {letter}
                <span className="ml-3 text-base font-normal text-muted-foreground">
                  ({breeds.length} ras)
                </span>
              </h2>
              <div className="mt-4 grid gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {breeds.map((breed) => (
                  <Link
                    key={breed.slug}
                    href={`/breeds/${breed.slug}`}
                    data-breed={breed.name.toLowerCase()}
                    className="group flex items-center gap-3 rounded-lg border bg-card p-3 transition-colors hover:border-primary hover:bg-accent/10"
                  >
                    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
                      <img
                        src={getBreedImage(breed)}
                        alt=""
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium group-hover:text-primary transition-colors">
                        {breed.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        FCI {breed.fciGroup} &middot; {breed.country}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary transition-colors" />
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t">
        <div className="mx-auto max-w-7xl px-6 pb-10 pt-10 lg:px-8">
          <div className="rounded-lg border bg-card p-6">
            <div className="flex items-start gap-4">
              <Dog className="mt-1 h-6 w-6 text-primary" />
              <div>
                <h2 className="text-xl font-semibold">
                  Klasyfikacja FCI – grupy ras
                </h2>
                <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
                  Międzynarodowa Federacja Kynologiczna (FCI) dzieli rasy psów
                  na 10 grup ze względu na ich przeznaczenie i cechy użytkowe.
                  Poniżej znajdziesz wszystkie grupy wraz z opisem.
                </p>
              </div>
            </div>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {[
                [1, "Psy pasterskie i zaganiające"],
                [2, "Pinczery, sznaucery, molosy"],
                [3, "Terriery"],
                [4, "Jamniki"],
                [5, "Szpice i psy pierwotne"],
                [6, "Psy gończe i posokowce"],
                [7, "Wyżły"],
                [8, "Aportery, płochacze, psy wodne"],
                [9, "Psy ozdobne i do towarzystwa"],
                [10, "Charty"],
              ].map(([num, desc]) => (
                <div
                  key={num}
                  className="rounded-md border bg-secondary/30 p-3"
                >
                  <p className="text-lg font-bold text-primary">FCI {num}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Każda rasa uznana przez{" "}
              <a href="https://www.fci.be" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary transition-colors">
                Fédération Cynologique Internationale
              </a>{" "}
              ma nadany unikalny numer wzorca FCI (np. Owczarek niemiecki – nr 166).<br />
              Numery te jednoznacznie identyfikują rasę w międzynarodowej klasyfikacji.
              {" "}<a href="https://www.fci.be/en/Nomenclature/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary transition-colors">
                Zobacz pełną nomenklaturę FCI →
              </a>
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/20 border-t px-6 py-8 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex-1">
              <h2 className="text-lg font-semibold">
                Nie znalazłeś swojej rasy?
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Baza danych obejmuje rasy uznane przez FCI oraz popularne rasy
                nieuznawane. Jeśli brakuje Twojej rasy, daj nam znać.
              </p>
            </div>
            <Button asChild>
              <Link href="/listings">
                Przeglądaj ogłoszenia
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
