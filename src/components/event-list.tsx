"use client";

import { useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EventFilters } from "@/components/event-filters";
import type { DogEvent } from "@/lib/supabase/types";

interface EventListProps {
  initialEvents: DogEvent[];
}

const REFRESH_INTERVAL = 6 * 60 * 60 * 1000;

export function EventList({ initialEvents }: EventListProps) {
  const [events, setEvents] = useState(initialEvents);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  async function refreshEvents() {
    setIsRefreshing(true);
    try {
      const res = await fetch("/api/events");
      if (res.ok) {
        const data = await res.json();
        setEvents(data);
        setLastRefresh(new Date());
      }
    } catch {
      // fallback to initial data on error
    } finally {
      setIsRefreshing(false);
    }
  }

  useEffect(() => {
    const interval = setInterval(refreshEvents, REFRESH_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    function onVisibilityChange() {
      if (document.visibilityState === "visible") {
        refreshEvents();
      }
    }
    document.addEventListener("visibilitychange", onVisibilityChange);
    return () => document.removeEventListener("visibilitychange", onVisibilityChange);
  }, []);

  useEffect(() => {
    function onFocus() {
      refreshEvents();
    }
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Ostatnia aktualizacja: {lastRefresh.toLocaleString("pl-PL")}
        </span>
        <Button
          variant="outline"
          size="sm"
          onClick={refreshEvents}
          disabled={isRefreshing}
        >
          <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          Odśwież
        </Button>
      </div>
      <EventFilters events={events} />
    </div>
  );
}
