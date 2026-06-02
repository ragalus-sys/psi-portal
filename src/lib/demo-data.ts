export const dashboardStats = [
  { label: "Profile psów", value: "8", helper: "+2 w tym miesiącu" },
  { label: "Aktywne ogłoszenia", value: "14", helper: "5 wyróżnionych" },
  { label: "Zapytania o krycie", value: "27", helper: "9 nowych" },
  { label: "AI match score", value: "91%", helper: "najlepsza para" },
];

export const dogs = [
  {
    id: "rex",
    name: "Rex Golden Star",
    breed: "Golden retriever",
    sex: "Reproduktor",
    age: "3 lata",
    city: "Warszawa",
    status: "Dostępny do krycia",
    health: ["HD A", "ED 0/0", "PRA clear"],
    score: 96,
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "luna",
    name: "Luna Amber Field",
    breed: "Labrador retriever",
    sex: "Suka hodowlana",
    age: "2 lata",
    city: "Poznan",
    status: "Planowany miot",
    health: ["HD A", "ED 0/0", "EIC clear"],
    score: 88,
    image:
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arno",
    name: "Arno von Baltic",
    breed: "Owczarek niemiecki",
    sex: "Reproduktor",
    age: "4 lata",
    city: "Gdansk",
    status: "Weryfikacja dokumentów",
    health: ["HD B", "DM clear"],
    score: 82,
    image:
      "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=900&q=80",
  },
];

export const kennels = [
  {
    id: "golden-star",
    name: "Golden Star FCI",
    city: "Warszawa",
    breeds: ["Golden retriever", "Labrador retriever"],
    dogs: 8,
    rating: 4.9,
    verified: true,
    image:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "amber-field",
    name: "Amber Field",
    city: "Poznan",
    breeds: ["Labrador retriever"],
    dogs: 5,
    rating: 4.8,
    verified: true,
    image:
      "https://images.unsplash.com/photo-1529472119196-cb724127a98e?auto=format&fit=crop&w=900&q=80",
  },
];

export const activity = [
  "Nowe zapytanie o krycie dla Rex Golden Star",
  "AI znalazlo 4 wysokiej jakosci dopasowania",
  "Profil hodowli Golden Star FCI uzyskal weryfikacje",
  "Dodano wynik badania PRA clear dla Rex Golden Star",
];

export const listings = [
  {
    id: "rex-stud",
    type: "Reproduktor",
    title: "Rex Golden Star dostępny do krycia",
    breed: "Golden retriever",
    city: "Warszawa",
    price: "2500 PLN",
    status: "Aktywne",
    image:
      "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "luna-litter",
    type: "Planowany miot",
    title: "Planowany miot Amber Field",
    breed: "Labrador retriever",
    city: "Poznań",
    price: "Zapytaj",
    status: "W przygotowaniu",
    image:
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "arno-stud",
    type: "Reproduktor",
    title: "Arno von Baltic - linia użytkowa",
    breed: "Owczarek niemiecki",
    city: "Gdańsk",
    price: "1800 PLN",
    status: "Weryfikacja",
    image:
      "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "bella-puppies",
    type: "Szczenięta",
    title: "Szczenięta golden retriever po Bella i Rex",
    breed: "Golden retriever",
    city: "Warszawa",
    price: "4500 PLN",
    status: "Aktywne",
    image:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "mira-stud",
    type: "Reproduktor",
    title: "Mira North Light - suka hodowlana",
    breed: "Border collie",
    city: "Kraków",
    price: "2000 PLN",
    status: "Aktywne",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "hera-litter",
    type: "Planowany miot",
    title: "Planowany miot po Arno i Hera",
    breed: "Owczarek niemiecki",
    city: "Wrocław",
    price: "Zapytaj",
    status: "Aktywne",
    image:
      "https://images.unsplash.com/photo-1553882809-a4f57e595701?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "nero-stud",
    type: "Reproduktor",
    title: "Nero z Wilczego Parowu - reproduktor",
    breed: "Owczarek belgijski",
    city: "Wrocław",
    price: "2200 PLN",
    status: "Aktywne",
    image:
      "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "snow-puppies",
    type: "Szczenięta",
    title: "Szczenięta Siberian husky do adopcji",
    breed: "Siberian husky",
    city: "Gdańsk",
    price: "3500 PLN",
    status: "W przygotowaniu",
    image:
      "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=900&q=80",
  },
];

export const matches = [
  {
    id: "rex-luna",
    male: "Rex Golden Star",
    female: "Luna Amber Field",
    score: 94,
    risk: "Niskie",
    reason: "Zgodne badania, dobry dystans genetyczny, ta sama grupa FCI.",
  },
  {
    id: "rex-mira",
    male: "Rex Golden Star",
    female: "Mira North Light",
    score: 87,
    risk: "Średnie",
    reason: "Bardzo dobry profil zdrowia, wymagana analiza rodowodu 4 pokolen.",
  },
  {
    id: "arno-hera",
    male: "Arno von Baltic",
    female: "Hera Working Line",
    score: 82,
    risk: "Niskie",
    reason: "Zgodny profil uzytkowy i komplet podstawowych badan.",
  },
];

export const conversations = [
  {
    id: "c1",
    name: "Anna Nowak",
    subject: "Zapytanie o Rex Golden Star",
    preview: "Czy możemy umówić rozmowę o warunkach krycia?",
    unread: true,
  },
  {
    id: "c2",
    name: "Marek Zielinski",
    subject: "Dokumenty zdrowotne",
    preview: "Wyslalem wyniki badan HD/ED do weryfikacji.",
    unread: false,
  },
  {
    id: "c3",
    name: "Katarzyna Lis",
    subject: "Planowany miot",
    preview: "Interesuje mnie miot planowany na jesien.",
    unread: true,
  },
];

export const adminUsers = [
  {
    id: "u1",
    name: "Jan Deweloper",
    email: "jan@example.com",
    plan: "Breeder Pro",
    status: "Aktywny",
    dogs: 8,
    listings: 14,
  },
  {
    id: "u2",
    name: "Anna Nowak",
    email: "anna@example.com",
    plan: "Hodowca",
    status: "Weryfikacja",
    dogs: 3,
    listings: 4,
  },
  {
    id: "u3",
    name: "Marek Zielinski",
    email: "marek@example.com",
    plan: "Starter",
    status: "Aktywny",
    dogs: 1,
    listings: 1,
  },
];

export const adminMetrics = [
  { label: "Użytkownicy", value: "1 248", helper: "+18% miesiąc do miesiąca" },
  { label: "Profile psów", value: "3 912", helper: "72% zweryfikowanych" },
  { label: "Ogłoszenia", value: "684", helper: "214 aktywnych" },
  { label: "Przychod MRR", value: "42 900 PLN", helper: "plan Breeder dominuje" },
];

export const moderationQueue = [
  {
    id: "m1",
    type: "Profil psa",
    title: "Rex Golden Star",
    reason: "Nowy dokument zdrowotny do weryfikacji",
    priority: "Wysoki",
  },
  {
    id: "m2",
    type: "Ogłoszenie",
    title: "Planowany miot Amber Field",
    reason: "Zmiana statusu na publiczne",
    priority: "Średni",
  },
  {
    id: "m3",
    type: "Hodowla",
    title: "Golden Star FCI",
    reason: "Prosba o badge zweryfikowanej hodowli",
    priority: "Wysoki",
  },
];
