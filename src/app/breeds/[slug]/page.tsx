import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Dog, MapPin, Ruler, Weight, Calendar, Palette, AlertCircle, BrainCircuit, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { getBreedBySlug, getAllBreeds, fciGroups, getBreedImage, getFciStandardUrl } from "@/data/breeds";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBreeds().map((breed) => ({ slug: breed.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const breed = getBreedBySlug(slug);
  if (!breed) return {};

  const groupName = fciGroups.find((g) => g.group === breed.fciGroup)?.name || "";

  return {
    title: `${breed.name} - rasa psa`,
    description:
      breed.longDescription?.slice(0, 160) ||
      `${breed.name} - rasa psa z grupy FCI ${breed.fciGroup} (${groupName}). Pochodzenie: ${breed.country}. ${breed.description}`,
    keywords: [
      breed.name.toLowerCase(),
      "rasa psa",
      `rasa psa ${breed.name.toLowerCase()}`,
      "kynologia",
      "FCI",
      `FCI ${breed.fciGroup}`,
      groupName.toLowerCase(),
      breed.country.toLowerCase(),
      "psy rasowe",
      "hodowla psów",
    ],
    openGraph: {
      title: `${breed.name} - rasa psa`,
      description: breed.description,
      url: `/breeds/${breed.slug}`,
      type: "article",
    },
    alternates: {
      canonical: `/breeds/${breed.slug}`,
    },
  };
}

const fciGroupNames: Record<number, string> = {
  1: "Psy pasterskie i zaganiające",
  2: "Pinczery, sznaucery, molosy i szwajcarskie psy pasterskie",
  3: "Terriery",
  4: "Jamniki",
  5: "Szpice i psy pierwotne",
  6: "Psy gończe i posokowce",
  7: "Wyżły",
  8: "Aportery, płochacze i psy wodne",
  9: "Psy ozdobne i do towarzystwa",
  10: "Charty",
};

export default async function BreedPage({ params }: Props) {
  const { slug } = await params;
  const breed = getBreedBySlug(slug);
  if (!breed) notFound();

  const allBreeds = getAllBreeds();
  const sameGroup = allBreeds
    .filter((b) => b.fciGroup === breed.fciGroup && b.slug !== breed.slug)
    .slice(0, 6);

  const schemaJson = {
    "@context": "https://schema.org",
    "@type": "Breed",
    name: breed.name,
    alternateName: breed.originalName || undefined,
    countryOfOrigin: breed.country,
    description: breed.description,
    ...(breed.longDescription ? { mainContent: breed.longDescription } : {}),
    url: `https://psi-portal.pl/breeds/${breed.slug}`,
  };

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJson) }}
      />

      <nav className="border-b bg-secondary/30 text-sm" aria-label="Breadcrumb">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 lg:px-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            PSI PORTAL
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link href="/breeds" className="text-muted-foreground hover:text-foreground transition-colors">
            Rasy psów
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium text-foreground">{breed.name}</span>
        </div>
      </nav>

      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="mb-8 overflow-hidden rounded-xl">
            <img
              src={getBreedImage(breed)}
              alt={breed.name}
              className="aspect-[3/1] w-full object-cover"
              loading="eager"
            />
          </div>
          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  FCI {breed.fciGroup}
                </span>
                {breed.fciNumber && (() => {
                  const fciUrl = getFciStandardUrl(breed);
                  const content = (
                    <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-3 py-1 text-sm text-muted-foreground">
                      Nr wzorca: {breed.fciNumber}
                      {fciUrl ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                      ) : (
                        <span className="text-xs text-muted-foreground/60" title="Numer wzorca FCI – każda uznana rasa ma unikalny numer nadany przez Fédération Cynologique Internationale.">ⓘ</span>
                      )}
                    </span>
                  );
                  return fciUrl ? (
                    <a href={fciUrl} target="_blank" rel="noopener noreferrer" className="hover:opacity-80 transition-opacity" title="Zobacz wzorzec rasy na stronie FCI">
                      {content}
                    </a>
                  ) : content;
                })()}
                <span className="rounded-md bg-secondary px-3 py-1 text-sm text-muted-foreground">
                  {breed.country}
                </span>
              </div>

              <h1 className="mt-4 text-4xl font-bold md:text-5xl">{breed.name}</h1>
            {breed.originalName && (
              <p className="mt-1 text-lg text-muted-foreground">{breed.originalName}</p>
            )}

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {breed.description}
            </p>

            {breed.longDescription && (
              <>
                <div className="mt-8 space-y-4 text-base leading-7">
                  {breed.longDescription.split(". ").map((sentence, i) => (
                    <p key={i}>{sentence}.</p>
                  ))}
                </div>
              </>
            )}
          </div>

          <aside className="space-y-5">
            {breed.temperament && (
              <div className="rounded-lg border bg-card p-5">
                <div className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Temperament</h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {breed.temperament.map((trait) => (
                    <span
                      key={trait}
                      className="rounded-md bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent"
                    >
                      {trait}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-lg border bg-card p-5">
              <div className="flex items-center gap-2">
                <Dog className="h-5 w-5 text-primary" />
                <h2 className="text-lg font-semibold">Dane hodowlane</h2>
              </div>
              <dl className="mt-4 space-y-3 text-sm">
                {breed.heightCm && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Ruler className="h-4 w-4" /> Wysokość w kłębie
                    </dt>
                    <dd className="font-semibold">
                      {breed.heightCm.min}–{breed.heightCm.max} cm
                    </dd>
                  </div>
                )}
                {breed.weightKg && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Weight className="h-4 w-4" /> Waga
                    </dt>
                    <dd className="font-semibold">
                      {breed.weightKg.min}–{breed.weightKg.max} kg
                    </dd>
                  </div>
                )}
                {breed.lifespan && (
                  <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-4 w-4" /> Długość życia
                    </dt>
                    <dd className="font-semibold">{breed.lifespan}</dd>
                  </div>
                )}
                <div className="flex items-center justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="h-4 w-4" /> Kraj pochodzenia
                  </dt>
                  <dd className="font-semibold">{breed.country}</dd>
                </div>
                <div className="flex items-center justify-between gap-4">
                    <dt className="flex items-center gap-2 text-muted-foreground">
                      <AlertCircle className="h-4 w-4" /> Grupa FCI
                    </dt>
                    <dd className="font-semibold">{fciGroupNames[breed.fciGroup] || `Grupa ${breed.fciGroup}`}</dd>
                  </div>
                  {breed.fciNumber && (
                    <div className="flex items-center justify-between gap-4 border-t pt-3">
                      <dt className="flex items-center gap-2 text-muted-foreground">
                        <AlertCircle className="h-4 w-4" /> Nr wzorca FCI
                      </dt>
                      <dd className="font-semibold">{breed.fciNumber}</dd>
                    </div>
                  )}
              </dl>
              <p className="mt-3 text-xs text-muted-foreground">
                Międzynarodowa Federacja Kynologiczna (FCI) nadaje każdej uznanej rasie unikalny numer wzorca.
                {" "}<a href="https://www.fci.be/en/Nomenclature/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-primary transition-colors">Zobacz nomenklaturę FCI →</a>
              </p>
            </div>

            {breed.colors && (
              <div className="rounded-lg border bg-card p-5">
                <div className="flex items-center gap-2">
                  <Palette className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">Umaszczenie</h2>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {breed.colors.map((color) => (
                    <span
                      key={color}
                      className="rounded-md bg-secondary px-3 py-1.5 text-sm"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Button asChild className="w-full">
              <Link href={`/listings?breed=${encodeURIComponent(breed.name)}`}>
                Szukaj ogłoszeń rasy {breed.name}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </aside>
          </div>
        </div>
      </section>

      {sameGroup.length > 0 && (
        <section className="border-b">
          <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
            <h2 className="text-2xl font-bold">
              Inne rasy z grupy FCI {breed.fciGroup}
            </h2>
            <p className="mt-2 text-muted-foreground">
              {fciGroupNames[breed.fciGroup]}
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {sameGroup.map((other) => (
                <Link
                  key={other.slug}
                  href={`/breeds/${other.slug}`}
                  className="group flex items-center gap-3 rounded-lg border bg-card p-4 transition-colors hover:border-primary"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-md">
                    <img
                      src={getBreedImage(other)}
                      alt=""
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium group-hover:text-primary transition-colors">
                      {other.name}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                      {other.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-secondary/20 px-6 py-10 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left">
            <div className="flex-1">
              <h2 className="text-lg font-semibold">Chcesz hodować {breed.name.toLowerCase()}?</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Załóż konto w PSI PORTAL i dodaj profil psa. Publikuj ogłoszenia,
                znajdź partnera do krycia i zarządzaj dokumentacją hodowlaną.
              </p>
            </div>
            <div className="flex gap-3">
              <Button asChild variant="outline">
                <Link href="/breeds">
                  <ArrowLeft className="h-4 w-4" />
                  Wszystkie rasy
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
