import type { EventType } from "@/lib/supabase/types";
import { eventTypeLabels, eventTypeColors } from "@/data/events";

interface EventBadgeProps {
  type: EventType;
}

export function EventBadge({ type }: EventBadgeProps) {
  return (
    <span className={`inline-flex items-center rounded-md px-2.5 py-0.5 text-xs font-medium ${eventTypeColors[type]}`}>
      {eventTypeLabels[type]}
    </span>
  );
}
