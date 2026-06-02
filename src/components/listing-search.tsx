"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Filter, MapPin, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import type { ListingCard as Listing } from "@/lib/server-data";

const allTypes = ["Reproduktor", "Planowany miot", "Szczenięta"];
const allStatuses = ["Aktywne", "W przygotowaniu", "Weryfikacja"];

export function ListingSearch({ listings }: { listings: Listing[] }) {
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const allBreeds = useMemo(
    () => [...new Set(listings.map((l) => l.breed))].sort(),
    [listings]
  );
  const allCities = useMemo(
    () => [...new Set(listings.map((l) => l.city))].sort(),
    [listings]
  );

  const [breedFilter, setBreedFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");

  const filtered = useMemo(() => {
    return listings.filter((l) => {
      if (query) {
        const q = query.toLowerCase();
        if (
          !l.title.toLowerCase().includes(q) &&
          !l.breed.toLowerCase().includes(q) &&
          !l.city.toLowerCase().includes(q)
        )
          return false;
      }
      if (typeFilter && l.type !== typeFilter) return false;
      if (statusFilter && l.status !== statusFilter) return false;
      if (breedFilter && l.breed !== breedFilter) return false;
      if (cityFilter && l.city !== cityFilter) return false;
      return true;
    });
  }, [listings, query, typeFilter, statusFilter, breedFilter, cityFilter]);

  const hasActiveFilters = query || typeFilter || statusFilter || breedFilter || cityFilter;

  function clearAll() {
    setQuery("");
    setTypeFilter("");
    setStatusFilter("");
    setBreedFilter("");
    setCityFilter("");
  }

  return (
    <div>
      <div className="grid gap-3 rounded-lg border bg-background p-4 shadow-sm lg:grid-cols-[1fr_auto]">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Rasa, miasto lub tytuł..."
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
            <Select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)}>
              <option value="">Wszystkie typy</option>
              {allTypes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Status</label>
            <Select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">Wszystkie statusy</option>
              {allStatuses.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-muted-foreground">Rasa</label>
            <Select value={breedFilter} onChange={(e) => setBreedFilter(e.target.value)}>
              <option value="">Wszystkie rasy</option>
              {allBreeds.map((b) => (
                <option key={b} value={b}>{b}</option>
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
          filtered.map((listing) => (
            <Link key={listing.id} href={`/listings/${listing.id}`} className="overflow-hidden rounded-lg border bg-card transition-shadow hover:shadow-md">
              <img
                src={listing.image}
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium text-primary">{listing.type}</p>
                    <h2 className="mt-1 text-xl font-semibold">{listing.title}</h2>
                  </div>
                  <span className="shrink-0 rounded-md bg-secondary px-2 py-1 text-xs font-medium">
                    {listing.status}
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap gap-2 text-sm text-muted-foreground">
                  <span>{listing.breed}</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {listing.city}
                  </span>
                </div>
                <div className="mt-5 flex items-center justify-between gap-4">
                  <p className="text-lg font-bold">{listing.price}</p>
                  <span className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                    Szczegóły
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="rounded-lg border bg-card p-6 text-sm text-muted-foreground md:col-span-2 xl:col-span-3">
            Brak ogłoszeń pasujących do kryteriów. Spróbuj zmienić filtry.
          </div>
        )}
      </div>
    </div>
  );
}
