import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Facebook,
  Globe,
  Instagram,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
  Trophy,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { getAllKennels, getKennelBySlug } from "@/data/kennels";
import { siteConfig } from "@/config/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return getAllKennels().map((kennel) => ({ slug: kennel.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const kennel = getKennelBySlug(slug);
  if (!kennel) return {};

  return {
    title: `${kennel.name} - hodowla psów`,
    description: kennel.longDescription
      ? kennel.longDescription.slice(0, 160)
      : kennel.description,
    keywords: [
      kennel.name,
      "hodowla",
      ...kennel.breeds,
      kennel.city,
      kennel.voivodeship,
      "FCI",
      "ZKwP",
      "psy rasowe",
      "hodowca",
    ],
    openGraph: {
      title: `${kennel.name} - hodowla psów | PSI PORTAL`,
      description: kennel.longDescription
        ? kennel.longDescription.slice(0, 160)
        : kennel.description,
      url: `/kennels/${slug}`,
      type: "article",
      images: [{ url: kennel.image }],
    },
    alternates: {
      canonical: `${siteConfig.url}/kennels/${slug}`,
    },
  };
}

const voivodeshipNames: Record<string, string> = {
  "mazowieckie": "Mazowieckie",
  "wielkopolskie": "Wielkopolskie",
  "dolnośląskie": "Dolnośląskie",
  "pomorskie": "Pomorskie",
  "małopolskie": "Małopolskie",
  "zachodniopomorskie": "Zachodniopomorskie",
  "podlaskie": "Podlaskie",
};

export default async function KennelPage({ params }: Props) {
  const { slug } = await params;
  const kennel = getKennelBySlug(slug);
  if (!kennel) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: kennel.name,
    description: kennel.description,
    image: kennel.image,
    address: {
      "@type": "PostalAddress",
      addressLocality: kennel.city,
      addressRegion: voivodeshipNames[kennel.voivodeship] || kennel.voivodeship,
      addressCountry: "PL",
    },
    founder: { "@type": "Person", name: kennel.owner },
    foundingDate: String(kennel.established),
    url: kennel.website || `${siteConfig.url}/kennels/${slug}`,
    email: kennel.email,
    telephone: kennel.phone,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: String(kennel.rating),
      bestRating: "5",
      ratingCount: kennel.dogs,
    },
  };

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-gradient-to-br from-violet-100 to-violet-200">
        <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
          <Button asChild variant="ghost" size="sm" className="mb-2 -ml-2">
            <Link href="/kennels">
              <ArrowLeft className="h-4 w-4" />
              Wszystkie hodowle
            </Link>
          </Button>
          <div className="grid items-end gap-8 lg:grid-cols-[1fr_400px]">
            <div>
              <div className="flex items-center gap-3 text-sm text-violet-700">
                <Building2 className="h-4 w-4" />
                <span>
                  {kennel.verified ? "Hodowla zweryfikowana" : "Hodowla w trakcie weryfikacji"}
                </span>
                {kennel.verified ? (
                  <CheckCircle2 className="h-4 w-4 text-green-600" />
                ) : null}
              </div>
              <h1 className="mt-3 text-5xl font-black leading-tight">
                {kennel.name}
              </h1>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-zinc-700">
                {kennel.description}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-6 text-sm text-zinc-600">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  {kennel.city}, {voivodeshipNames[kennel.voivodeship]}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Od {kennel.established} roku
                </span>
                <span className="inline-flex items-center gap-2">
                  <Star className="h-4 w-4 text-amber-500" />
                  {kennel.rating}/5
                </span>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-lg">
              <img
                src={kennel.image}
                alt={kennel.name}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 lg:grid-cols-[1fr_360px] lg:px-8">
        <div className="space-y-10">
          <section>
            <h2 className="text-3xl font-black">O hodowli</h2>
            <p className="mt-4 leading-8 text-zinc-700">{kennel.longDescription}</p>
          </section>

          {kennel.achievements?.length ? (
            <section>
              <div className="flex items-center gap-3">
                <Trophy className="h-6 w-6 text-amber-500" />
                <h2 className="text-2xl font-black">Osiągnięcia</h2>
              </div>
              <ul className="mt-4 grid gap-2">
                {kennel.achievements.map((a) => (
                  <li key={a} className="flex items-center gap-3 rounded-lg border bg-card p-3 text-sm">
                    <Trophy className="h-4 w-4 shrink-0 text-amber-500" />
                    {a}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {kennel.facilities?.length ? (
            <section>
              <h2 className="text-2xl font-black">Zaplecze hodowlane</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {kennel.facilities.map((f) => (
                  <span
                    key={f}
                    className="inline-flex items-center gap-1 rounded-md border bg-card px-3 py-1.5 text-sm"
                  >
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    {f}
                  </span>
                ))}
              </div>
            </section>
          ) : null}

          {kennel.images?.length ? (
            <section>
              <h2 className="text-2xl font-black">Galeria</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {kennel.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt={`${kennel.name} - zdjęcie ${i + 1}`}
                    className="aspect-[4/3] w-full rounded-xl object-cover shadow-md"
                  />
                ))}
              </div>
            </section>
          ) : null}
        </div>

        <aside className="space-y-6">
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-bold">Rasy w hodowli</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {kennel.breeds.map((breed) => (
                <span
                  key={breed}
                  className="rounded-md bg-violet-100 px-3 py-1.5 text-sm font-medium text-violet-800"
                >
                  {breed}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <h3 className="text-lg font-bold">Dane hodowcy</h3>
            <div className="mt-4 space-y-3 text-sm">
              <p>
                <span className="font-semibold">Właściciel:</span>{" "}
                <span className="text-muted-foreground">{kennel.owner}</span>
              </p>
              <p>
                <span className="font-semibold">Psy w hodowli:</span>{" "}
                <span className="text-muted-foreground">{kennel.dogs}</span>
              </p>
              {kennel.fciRegistration ? (
                <p>
                  <span className="font-semibold">Rejestracja:</span>{" "}
                  <span className="text-muted-foreground">{kennel.fciRegistration}</span>
                </p>
              ) : null}
              <div className="flex items-center gap-1">
                <ShieldCheck className="h-4 w-4 text-green-600" />
                <span className="text-sm font-medium text-green-700">
                  {kennel.verified ? "Hodowla zweryfikowana" : "W trakcie weryfikacji"}
                </span>
              </div>
            </div>
          </div>

          {kennel.email || kennel.phone || kennel.website ? (
            <div className="rounded-xl border bg-card p-6 shadow-sm">
              <h3 className="text-lg font-bold">Kontakt</h3>
              <div className="mt-4 space-y-3 text-sm">
                {kennel.email ? (
                  <a
                    href={`mailto:${kennel.email}`}
                    className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Mail className="h-4 w-4" />
                    {kennel.email}
                  </a>
                ) : null}
                {kennel.phone ? (
                  <a
                    href={`tel:${kennel.phone}`}
                    className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Phone className="h-4 w-4" />
                    {kennel.phone}
                  </a>
                ) : null}
                {kennel.website ? (
                  <a
                    href={kennel.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Globe className="h-4 w-4" />
                    Strona WWW
                  </a>
                ) : null}
                {kennel.facebook ? (
                  <a
                    href={`https://facebook.com/${kennel.facebook}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Facebook className="h-4 w-4" />
                    Facebook
                  </a>
                ) : null}
                {kennel.instagram ? (
                  <a
                    href={`https://instagram.com/${kennel.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 text-muted-foreground transition-colors hover:text-primary"
                  >
                    <Instagram className="h-4 w-4" />
                    Instagram
                  </a>
                ) : null}
              </div>
            </div>
          ) : null}

          <Button asChild className="w-full">
            <Link href="/auth/register">
              Skontaktuj się z hodowcą
            </Link>
          </Button>
        </aside>
      </div>

      <section className="border-t bg-secondary/30 px-6 py-8">
        <div className="mx-auto max-w-7xl lg:px-8">
          <Button asChild variant="outline" size="sm">
            <Link href="/kennels">
              <ArrowLeft className="h-4 w-4" />
              Powrót do katalogu hodowli
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
