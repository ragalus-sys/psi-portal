import { dogs as demoDogs, listings as demoListings } from "@/lib/demo-data";
import { createSupabaseServerClient, getUser } from "@/lib/supabase/server";
import type { Database, DogEvent, DogHealthRow, DogTitleRow, DogPhotoRow } from "@/lib/supabase/types";
import { getAllEvents, getDashboardEvents, getEventBySlug } from "@/data/events";

type DogRow = Database["public"]["Tables"]["dogs"]["Row"];
type ListingRow = Database["public"]["Tables"]["listings"]["Row"];

export type DogCard = {
  id: string;
  name: string;
  breed: string;
  sex: string;
  age: string;
  city: string;
  status: string;
  health: string[];
  score: number;
  image: string;
};

export type ListingCard = {
  id: string;
  type: string;
  title: string;
  breed: string;
  city: string;
  price: string;
  status: string;
  image: string;
};

const dogImages = demoDogs.map((dog) => dog.image);
const listingImages = demoListings.map((listing) => listing.image);

export type DogHealthItem = {
  id: string;
  test_name: string;
  result: string;
  tested_at: string | null;
  document_url: string | null;
};

export type DogTitleItem = {
  id: string;
  title: string;
  event: string | null;
  awarded_at: string | null;
};

export type DogPhotoItem = {
  id: string;
  url: string;
  sort_order: number;
};

const statusLabels: Record<string, string> = {
  active: "Aktywne",
  available: "Dostępny do krycia",
  draft: "Szkic",
  planned_litter: "Planowany miot",
  published: "Opublikowane",
  verification: "Weryfikacja dokumentów",
};

const typeLabels: Record<string, string> = {
  adoption: "Adopcja",
  female: "Suka hodowlana",
  litter: "Planowany miot",
  puppy: "Szczenięta",
  stud: "Reproduktor",
};

async function withTimeout<T>(promise: Promise<T>, timeoutMs = 3000) {
  return Promise.race([
    promise,
    new Promise<null>((resolve) => {
      setTimeout(() => resolve(null), timeoutMs);
    }),
  ]);
}

function fallbackImage(images: string[], id: string) {
  const index = Math.abs(
    id.split("").reduce((sum, char) => sum + char.charCodeAt(0), 0)
  );
  return images[index % images.length];
}

function formatAge(birthDate: string | null) {
  if (!birthDate) return "Wiek niepodany";

  const birth = new Date(birthDate);
  if (Number.isNaN(birth.getTime())) return "Wiek niepodany";

  const now = new Date();
  const years = now.getFullYear() - birth.getFullYear();
  const hadBirthday =
    now.getMonth() > birth.getMonth() ||
    (now.getMonth() === birth.getMonth() && now.getDate() >= birth.getDate());
  const age = Math.max(0, hadBirthday ? years : years - 1);

  if (age === 1) return "1 rok";
  if (age > 1 && age < 5) return `${age} lata`;
  return `${age} lat`;
}

function formatPrice(priceCents: number | null, currency: string) {
  if (!priceCents) return "Zapytaj";
  return `${Math.round(priceCents / 100).toLocaleString("pl-PL")} ${currency}`;
}

function toDogCard(dog: DogRow): DogCard {
  const health = [
    dog.pedigree_number ? `Rodowod ${dog.pedigree_number}` : null,
    dog.kennel_organization,
    dog.fci_group ? `FCI ${dog.fci_group}` : null,
  ].filter(Boolean) as string[];

  return {
    id: dog.id,
    name: dog.name,
    breed: dog.breed,
    sex: dog.sex === "male" ? "Reproduktor" : "Suka hodowlana",
    age: formatAge(dog.birth_date),
    city: dog.city || dog.country || "Lokalizacja niepodana",
    status: statusLabels[dog.breeding_status] || dog.breeding_status,
    health: health.length ? health : ["Dokumenty do uzupelnienia"],
    score: 80,
    image: fallbackImage(dogImages, dog.id),
  };
}

function toListingCard(listing: ListingRow, dog?: DogRow): ListingCard {
  return {
    id: listing.id,
    type: typeLabels[listing.type] || listing.type,
    title: listing.title,
    breed: dog?.breed || "Rasa nieprzypisana",
    city: dog?.city || dog?.country || "Lokalizacja w opisie",
    price: formatPrice(listing.price_cents, listing.currency),
    status: statusLabels[listing.status] || listing.status,
    image: fallbackImage(listingImages, dog?.id || listing.id),
  };
}

async function getDogsById(
  supabase: NonNullable<Awaited<ReturnType<typeof createSupabaseServerClient>>>,
  dogIds: string[]
) {
  const uniqueIds = [...new Set(dogIds.filter(Boolean))];
  if (!uniqueIds.length) return new Map<string, DogRow>();

  const result = await withTimeout(
    Promise.resolve(supabase.from("dogs").select("*").in("id", uniqueIds))
  );

  if (!result || result.error) return new Map<string, DogRow>();

  return new Map((result.data || []).map((dog) => [dog.id, dog as DogRow]));
}

export async function getDogById(id: string): Promise<DogRow | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return demoDogs.find((d) => d.id === id) as unknown as DogRow || null;
  }
  const result = await withTimeout(
    Promise.resolve(supabase.from("dogs").select("*").eq("id", id).single())
  );
  if (!result || result.error) return null;
  return result.data as DogRow;
}

export async function getDogHealth(dogId: string): Promise<DogHealthItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const result = await withTimeout(
    Promise.resolve(
      supabase.from("dog_health").select("*").eq("dog_id", dogId).order("created_at", { ascending: false })
    )
  );
  if (!result || result.error) return [];
  return (result.data || []).map((r: DogHealthRow) => ({
    id: r.id,
    test_name: r.test_name,
    result: r.result,
    tested_at: r.tested_at,
    document_url: r.document_url,
  }));
}

export async function getDogTitles(dogId: string): Promise<DogTitleItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const result = await withTimeout(
    Promise.resolve(
      supabase.from("dog_titles").select("*").eq("dog_id", dogId).order("created_at", { ascending: false })
    )
  );
  if (!result || result.error) return [];
  return (result.data || []).map((r: DogTitleRow) => ({
    id: r.id,
    title: r.title,
    event: r.event,
    awarded_at: r.awarded_at,
  }));
}

export async function getDogPhotos(dogId: string): Promise<DogPhotoItem[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return [];
  const result = await withTimeout(
    Promise.resolve(
      supabase.from("dog_photos").select("*").eq("dog_id", dogId).order("sort_order", { ascending: true })
    )
  );
  if (!result || result.error) return [];
  return (result.data || []).map((r: DogPhotoRow) => ({
    id: r.id,
    url: r.url,
    sort_order: r.sort_order,
  }));
}

export async function getDashboardDogs(): Promise<DogCard[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoDogs;

  const user = await getUser();
  if (!user) return demoDogs;

  const result = await withTimeout(
    Promise.resolve(
      supabase
        .from("dogs")
        .select("*")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false })
    )
  );

  if (!result || result.error) return demoDogs;
  return (result.data || []).map(toDogCard);
}

export async function getDashboardListings(): Promise<ListingCard[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoListings;

  const user = await getUser();
  if (!user) return demoListings;

  const result = await withTimeout(
    Promise.resolve(
      supabase
        .from("listings")
        .select("*")
        .eq("owner_id", user.id)
        .order("created_at", { ascending: false })
    )
  );

  if (!result || result.error) return demoListings;

  const listings = (result.data || []) as ListingRow[];
  const dogsById = await getDogsById(
    supabase,
    listings.map((listing) => listing.dog_id || "")
  );

  return listings.map((listing) =>
    toListingCard(
      listing,
      listing.dog_id ? dogsById.get(listing.dog_id) : undefined
    )
  );
}

function toEventCard(event: DogEvent) {
  return event;
}

export async function getPublicEvents(): Promise<DogEvent[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return getAllEvents();

  const result = await withTimeout(
    Promise.resolve(
      supabase
        .from("events")
        .select("*")
        .eq("status", "published")
        .order("start_date", { ascending: true })
    )
  );

  if (!result || result.error) return getAllEvents();
  return ((result.data || []) as DogEvent[]).map(toEventCard);
}

export async function getPublicEventBySlug(slug: string): Promise<DogEvent | null> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return getEventBySlug(slug) || null;

  const result = await withTimeout(
    Promise.resolve(
      supabase
        .from("events")
        .select("*")
        .eq("slug", slug)
        .eq("status", "published")
        .single()
    )
  );

  if (!result || result.error) return getEventBySlug(slug) || null;
  return result.data as DogEvent;
}

export async function getDashboardEventsData(): Promise<DogEvent[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return getDashboardEvents();

  const user = await getUser();
  if (!user) return getDashboardEvents();

  const result = await withTimeout(
    Promise.resolve(
      supabase
        .from("events")
        .select("*")
        .eq("created_by", user.id)
        .order("start_date", { ascending: false })
    )
  );

  if (!result || result.error) return getDashboardEvents();
  return ((result.data || []) as DogEvent[]).map(toEventCard);
}

export async function getPublicListings(): Promise<ListingCard[]> {
  const supabase = await createSupabaseServerClient();
  if (!supabase) return demoListings;

  const result = await withTimeout(
    Promise.resolve(
      supabase
        .from("listings")
        .select("*")
        .in("status", ["active", "published"])
        .order("created_at", { ascending: false })
    )
  );

  if (!result || result.error) return demoListings;

  const listings = (result.data || []) as ListingRow[];
  const dogsById = await getDogsById(
    supabase,
    listings.map((listing) => listing.dog_id || "")
  );

  return listings.map((listing) =>
    toListingCard(
      listing,
      listing.dog_id ? dogsById.get(listing.dog_id) : undefined
    )
  );
}
