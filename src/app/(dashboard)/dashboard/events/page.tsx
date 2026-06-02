import Link from "next/link";
import { Calendar, ExternalLink, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventBadge } from "@/components/event-badge";
import { getDashboardEvents } from "@/data/events";
import { eventTypeLabels, statusLabels } from "@/data/events";
import { DeleteEventButton } from "./delete-event-button";

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default async function DashboardEventsPage() {
  const events = getDashboardEvents();

  return (
    <main className="h-full overflow-y-auto p-6 lg:p-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">Kalendarz kynologiczny</p>
          <h1 className="text-3xl font-bold">Wydarzenia</h1>
        </div>
        <Button asChild>
          <Link href="/dashboard/events/new">
            <Plus className="h-4 w-4" />
            Nowe wydarzenie
          </Link>
        </Button>
      </div>

      <div className="mt-6 grid gap-4">
        {events.length ? events.map((event) => (
          <article
            key={event.id}
            className="grid gap-4 rounded-lg border bg-card p-5 lg:grid-cols-[1fr_auto]"
          >
            <div className="flex gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-md bg-primary/10">
                <Calendar className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-semibold">{event.title}</h2>
                  <EventBadge type={event.type} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {formatDate(event.startDate)}
                  {event.endDate && ` - ${formatDate(event.endDate)}`}
                  {event.city && ` / ${event.city}`}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3 lg:justify-end">
              <span className="rounded-md bg-secondary px-2 py-1 text-sm">
                {statusLabels[event.status]}
              </span>
              <Button asChild variant="outline" size="sm">
                <Link href={`/wydarzenia/${event.slug}`}>
                  <ExternalLink className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link href={`/dashboard/events/${event.id}/edit`}>
                  <Pencil className="h-4 w-4" />
                </Link>
              </Button>
              <DeleteEventButton id={event.id} />
            </div>
          </article>
        )) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground">
            Nie masz jeszcze wydarzeń. Dodaj pierwsze wydarzenie, aby pojawiło się
            w kalendarzu publicznym.
          </div>
        )}
      </div>
    </main>
  );
}
