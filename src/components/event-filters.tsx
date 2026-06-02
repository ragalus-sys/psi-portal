"use client";

import { useMemo, useState } from "react";
import { Filter, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { EventCard } from "@/components/event-card";
import type { DogEvent, EventType } from "@/lib/supabase/types";
import { eventTypeLabels } from "@/data/events";

interface EventFiltersProps {
  events: DogEvent[];
}

export function EventFilters({ events }: EventFiltersProps) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<EventType | "">("");
  const [cityFilter, setCityFilter] = useState("");
  const [periodFilter, setPeriodFilter] = useState<"all" | "upcoming" | "past">("all");
  const [showFilters, setShowFilters] = useState(false);

  const allCities = useMemo(
    () => [...new Set(events.map((e) => e.city).filter(Boolean))].sort() as string[],
    [events]
  );
  const allTypes = useMemo(
    () => [...new Set(events.map((e) => e.type))],
    [events]
  );

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (query) {
        const q = query.toLowerCase();
        if (
          !e.title.toLowerCase().includes(q) &&
          !e.description.toLowerCase().includes(q) &&
          !e.city?.toLowerCase().includes(q)
        )
          return false;
      }
      if (typeFilter && e.type !== typeFilter) return false;
      if (cityFilter && e.city !== cityFilter) return false;
      if (periodFilter === "upcoming") {
        const end = e.endDate ? new Date(e.endDate) : new Date(e.startDate);
        if (end < new Date()) return false;
      }
      if (periodFilter === "past") {
        const end = e.endDate ? new Date(e.endDate) : new Date(e.startDate);
        if (end >= new Date()) return false;
      }
      return true;
    });
  }, [events, query, typeFilter, cityFilter, periodFilter]);

  const hasActiveFilters = query || typeFilter || cityFilter || periodFilter !== "all";

  function clearAll() {
    setQuery("");
    setTypeFilter("");
    setCityFilter("");
    setPeriodFilter("all");
  }

  return (
    <div>
      <div className="grid gap-3 rounded-lg border bg-background p-4 shadow-sm lg:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Szukaj wydarzenia..."
            className="pl-9"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          <Button
            variant={showFilters ? "default" : "outline"}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="h-4 w-4" />
            Filtry
          </Button>
          {hasActiveFilters ? (
            <Button variant="ghost" onClick={clearAll} size="icon">
              <X className="h-4 w-4" />
            </Button>
          ) : null}
        </div>
      </div>

      {showFilters ? (
        <div className="mt-3 grid gap-3 rounded-lg border bg-card p-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Typ</label>
            <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value as EventType | "")}>
              <option value="">Wszystkie typy</option>
              {allTypes.map((t) => (
                <option key={t} value={t}>{eventTypeLabels[t]}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Miasto</label>
            <Select value={cityFilter} onChange={(e) => setCityFilter(e.target.value)}>
              <option value="">Wszystkie miasta</option>
              {allCities.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Okres</label>
            <Select value={periodFilter} onChange={(e) => setPeriodFilter(e.target.value as "all" | "upcoming" | "past")}>
              <option value="all">Wszystkie</option>
              <option value="upcoming">Nadchodzące</option>
              <option value="past">Archiwalne</option>
            </Select>
          </div>
        </div>
      ) : null}

      {hasActiveFilters ? (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>Wyniki: {filtered.length}</span>
          <Button variant="ghost" size="sm" onClick={clearAll} className="h-auto px-2 py-0.5 text-xs">
            Wyczyść filtry
          </Button>
        </div>
      ) : null}

      <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.length ? (
          filtered.map((event) => <EventCard key={event.id} event={event} />)
        ) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground md:col-span-2 xl:col-span-3">
            Brak wydarzeń pasujących do kryteriów. Spróbuj zmienić filtry.
          </div>
        )}
      </div>
    </div>
  );
}
