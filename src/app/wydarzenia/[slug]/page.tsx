import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, Clock, ExternalLink, MapPin, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { EventBadge } from "@/components/event-badge";
import { getAllEvents, getEventBySlug } from "@/data/events";

interface Props {
  params: Promise<{ slug: string }>;
}

export const revalidate = 21600;

export async function generateStaticParams() {
  return getAllEvents().map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) return {};

  return {
    title: `${event.title} - Wydarzenia`,
    description: event.description,
    openGraph: {
      title: event.title,
      description: event.description,
      url: `/wydarzenia/${event.slug}`,
      type: "article",
    },
    alternates: {
      canonical: `/wydarzenia/${event.slug}`,
    },
  };
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("pl-PL", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDateRange(start: string, end?: string): string {
  const startDate = formatDate(start);
  if (!end) return `${startDate}, godz. ${formatTime(start)}`;
  const endDate = formatDate(end);
  if (startDate === endDate) {
    return `${startDate}, ${formatTime(start)} - ${formatTime(end)}`;
  }
  return `${startDate} - ${endDate}`;
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEventBySlug(slug);
  if (!event) notFound();

  const allEvents = getAllEvents();
  const otherEvents = allEvents
    .filter((e) => e.slug !== slug)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />

      <nav className="border-b bg-secondary/30 text-sm" aria-label="Breadcrumb">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 lg:px-8">
          <Link href="/" className="text-muted-foreground hover:text-foreground transition-colors">
            PSI PORTAL
          </Link>
          <span className="text-muted-foreground">/</span>
          <Link href="/wydarzenia" className="text-muted-foreground hover:text-foreground transition-colors">
            Wydarzenia
          </Link>
          <span className="text-muted-foreground">/</span>
          <span className="font-medium text-foreground">{event.title}</span>
        </div>
      </nav>

      <section className="border-b">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1fr_400px]">
            <div>
              <EventBadge type={event.type} />
              <h1 className="mt-4 text-4xl font-bold md:text-5xl">{event.title}</h1>
              <p className="mt-6 text-lg leading-8 text-muted-foreground">
                {event.description}
              </p>
              {event.longDescription && (
                <div className="mt-8 space-y-4 text-base leading-7 text-muted-foreground">
                  {event.longDescription.split(". ").map((sentence, i) => (
                    <p key={i}>{sentence}.</p>
                  ))}
                </div>
              )}
            </div>

            <aside className="space-y-5">
              <div className="rounded-lg border bg-card p-5">
                <h2 className="text-lg font-semibold">Szczegóły wydarzenia</h2>
                <dl className="mt-4 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="text-muted-foreground">Data</dt>
                      <dd className="font-medium">
                        {formatDateRange(event.startDate, event.endDate)}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                    <div>
                      <dt className="text-muted-foreground">Miejsce</dt>
                      <dd className="font-medium">{event.location}</dd>
                      {event.address && (
                        <dd className="text-xs text-muted-foreground">{event.address}</dd>
                      )}
                    </div>
                  </div>
                  {event.organizer && (
                    <div className="flex items-start gap-3">
                      <User className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <div>
                        <dt className="text-muted-foreground">Organizator</dt>
                        <dd className="font-medium">{event.organizer}</dd>
                      </div>
                    </div>
                  )}
                </dl>
              </div>

              {event.websiteUrl && (
                <Button asChild className="w-full">
                  <a href={event.websiteUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4" />
                    Strona wydarzenia
                  </a>
                </Button>
              )}

              {event.imageUrl && (
                <div className="overflow-hidden rounded-lg border">
                  <img
                    src={event.imageUrl}
                    alt=""
                    className="w-full object-cover"
                    loading="lazy"
                  />
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>

      {otherEvents.length > 0 && (
        <section className="border-b">
          <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
            <h2 className="text-2xl font-bold">Inne wydarzenia</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {otherEvents.map((other) => (
                <Link
                  key={other.id}
                  href={`/wydarzenia/${other.slug}`}
                  className="group rounded-lg border bg-card p-5 transition-colors hover:border-primary"
                >
                  <EventBadge type={other.type} />
                  <h3 className="mt-2 font-semibold group-hover:text-primary transition-colors">
                    {other.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                    {other.description}
                  </p>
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
              <h2 className="text-lg font-semibold">Nie przegap żadnego wydarzenia!</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Sprawdź kalendarz wydarzeń kynologicznych i zaplanuj swój udział
                w wystawach, szkoleniach i warsztatach.
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/wydarzenia">
                <ArrowLeft className="h-4 w-4" />
                Wszystkie wydarzenia
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
