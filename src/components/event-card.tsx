import Link from "next/link";
import { Calendar, MapPin, Clock } from "lucide-react";
import { EventBadge } from "@/components/event-badge";
import type { DogEvent } from "@/lib/supabase/types";

interface EventCardProps {
  event: DogEvent;
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("pl-PL", {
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

export function EventCard({ event }: EventCardProps) {
  return (
    <article className="overflow-hidden rounded-lg border bg-card transition-colors hover:border-primary">
      {event.imageUrl && (
        <Link href={`/wydarzenia/${event.slug}`}>
          <img
            src={event.imageUrl}
            alt=""
            className="aspect-[16/9] w-full object-cover"
            loading="lazy"
          />
        </Link>
      )}
      <div className="p-5">
        <EventBadge type={event.type} />
        <h2 className="mt-3 text-xl font-semibold">
          <Link href={`/wydarzenia/${event.slug}`} className="hover:text-primary transition-colors">
            {event.title}
          </Link>
        </h2>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">
          {event.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            {formatDate(event.startDate)}
            {event.endDate && ` - ${formatDate(event.endDate)}`}
          </span>
          {event.city && (
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4" />
              {event.city}
            </span>
          )}
        </div>
        {event.organizer && (
          <p className="mt-2 text-xs text-muted-foreground">
            Organizator: {event.organizer}
          </p>
        )}
      </div>
    </article>
  );
}
