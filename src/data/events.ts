import type { DogEvent, EventType, EventStatus } from "@/lib/supabase/types";

export const eventTypeLabels: Record<EventType, string> = {
  exhibition: "Wystawa",
  competition: "Konkurs",
  training: "Szkolenie",
  workshop: "Warsztaty",
  seminar: "Seminarium",
  meeting: "Spotkanie",
  other: "Inne",
};

export const eventTypeColors: Record<EventType, string> = {
  exhibition: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  competition: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
  training: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  workshop: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  seminar: "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-400",
  meeting: "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-400",
  other: "bg-slate-100 text-slate-800 dark:bg-slate-900/30 dark:text-slate-400",
};

export const statusLabels: Record<EventStatus, string> = {
  draft: "Szkic",
  published: "Opublikowane",
  cancelled: "Anulowane",
  completed: "Zakończone",
};

const demoEvents: DogEvent[] = [
  {
    id: "cacib-gdansk-styczen-2026",
    slug: "cacib-gdansk-styczen-2026",
    title: "Międzynarodowa Wystawa Psów Rasowych CACIB Gdańsk",
    type: "exhibition",
    description:
      "Międzynarodowa wystawa psów rasowych CACIB organizowana przez Oddział ZKwP w Gdyni. Około 1500 psów z Polski i zagranicy.",
    longDescription:
      "Wystawa międzynarodowa z prestiżowym tytułem CACIB. Sędziowie z kilku krajów europejskich. Klasy: otwarta, pośrednia, championów, młodzieży, weteranów i szczeniąt. Konkurs na Najlepszego Psa Wystawy, Najlepsze Młode i Najlepszego Weterana. Na terenie wystawy stoiska z akcesoriami i karmą. Wstęp dla zwiedzających: 10-20 zł.",
    startDate: "2026-01-10T09:00:00.000Z",
    endDate: "2026-01-11T17:00:00.000Z",
    location: "Hala sportowa, Gdańsk",
    city: "Gdańsk",
    address: "Gdańsk",
    organizer: "ZKwP Oddział w Gdyni",
    websiteUrl: "https://zkwp.pl/wystawy.php?rok=2026",
    imageUrl:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "cacib-katowice-luty-2026",
    slug: "cacib-katowice-luty-2026",
    title: "Międzynarodowa Wystawa Psów Rasowych CACIB Katowice",
    type: "exhibition",
    description:
      "Międzynarodowa wystawa CACIB w Katowicach. Wystawa wszystkich grup FCI z udziałem sędziów zagranicznych.",
    longDescription:
      "Wystawa międzynarodowa pod patronatem ZKwP. Oceniane są wszystkie grupy FCI. Możliwość zdobycia tytułów: championa Polski, championa międzynarodowego oraz certyfikatów CACIB. Na terenie obiektu gastronomia, stoiska handlowe i groomerskie. Wystawa rozdzielona na dwa dni: sobota i niedziela.",
    startDate: "2026-02-07T09:00:00.000Z",
    endDate: "2026-02-08T17:00:00.000Z",
    location: "MCK Katowice",
    city: "Katowice",
    address: "Pl. Sławika 1, 40-001 Katowice",
    organizer: "ZKwP Oddział w Katowicach",
    websiteUrl: "https://zkwp.pl/wystawy.php?rok=2026",
    imageUrl:
      "https://images.unsplash.com/photo-1524514587685-e4ae857c0f6c?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "warsztaty-posokowce-kluczbork",
    slug: "warsztaty-posokowce-kluczbork",
    title: "Warsztaty dla Przewodników Posokowców i Tropowców – Kluczbork",
    type: "workshop",
    description:
      "Trzydniowe warsztaty praktyczne dla przewodników posokowców i tropowców na terenie Borów Stobrawskich.",
    longDescription:
      "Warsztaty organizowane przez Klub Posokowców PZŁ. Zajęcia praktyczne w terenie (Bory Stobrawskie, Nadleśnictwo Kluczbork) oraz teoretyczne w pensjonacie. Program: doskonalenie pracy posokowca i tropowca, czytanie mapy, praca w trudnych warunkach terenowych. Zajęcia od 9:00 do 22:00 z przerwami na posiłki. Koszt: 300-450 zł od osoby (zależnie od członkostwa). Nocleg i wyżywienie: 500 zł.",
    startDate: "2026-03-06T09:00:00.000Z",
    endDate: "2026-03-08T18:00:00.000Z",
    location: "OHZ Kluczbork / Bory Stobrawskie",
    city: "Kluczbork",
    address: "Wierzchy, woj. Opolskie",
    organizer: "Klub Posokowców PZŁ",
    websiteUrl: "https://klubposokowca.org.pl/warsztaty-dla-przewodnikow-posokowcow-i-tropowcow-3/",
    imageUrl:
      "https://images.unsplash.com/photo-1541600387638-8f8c9c3f1c79?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "zawody-agility-ksiazenice",
    slug: "zawody-agility-ksiazenice",
    title: "II Książenickie Zawody Agility – Warszawa",
    type: "competition",
    description:
      "Oficjalne zawody agility ZKwP w klasach A1, A2 i A3. Sędzia: Kate Thomson. Zapisy przez system Agilix.",
    longDescription:
      "Zawody agility organizowane przez ZKwP. Klasy: A1 (debiuty), A2 (średniozaawansowani), A3 (eksperci). Równolegle konkurencja jumping. Limit miejsc ograniczony. Każdy uczestnik musi posiadać aktualną książeczkę zdrowia psa i opłaconą składkę ZKwP. Na zwycięzców czekają puchary i nagrody rzeczowe. Parkur treningowy dostępny dzień przed zawodami.",
    startDate: "2026-04-11T08:00:00.000Z",
    endDate: "2026-04-12T17:00:00.000Z",
    location: "Książenice k/Warszawy",
    city: "Warszawa",
    address: "Książenice",
    organizer: "ZKwP Oddział Warszawa",
    websiteUrl: "https://agility.agilix.dog/competitions",
    imageUrl:
      "https://images.unsplash.com/photo-1553882809-a4f57e595701?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "wystawa-krajowa-moszna",
    slug: "wystawa-krajowa-moszna",
    title: "Krajowa Wystawa Psów Rasowych – Moszna",
    type: "exhibition",
    description:
      "Krajowa wystawa psów wszystkich grup FCI w malowniczym zamku Moszna. Wystawy klubowe bokserów, spanieli i ras nieuznanych.",
    longDescription:
      "Weekend wystawowy w Zamku Moszna. W sobotę: Krajowa Wystawa Psów Rasowych (wszystkie grupy) oraz wystawy klubowe: bokserów, spanieli i psów dowodnych, a także ras nieuznanych. W niedzielę: dalszy ciąg wystaw krajowych. Na miejscu: stoiska hodowlane, gastronomiczne i z akcesoriami. Wstęp wolny dla zwiedzających.",
    startDate: "2026-04-25T09:00:00.000Z",
    endDate: "2026-04-26T16:00:00.000Z",
    location: "Zamek Moszna",
    city: "Moszna",
    address: "Zamek Moszna, woj. Opolskie",
    organizer: "ZKwP Oddział w Opolu",
    websiteUrl: "https://zkwp-opole.pl/krajowa-wystawa-psow-rasowych-25-04-2026-national-dog-show-25-04-2026/",
    imageUrl:
      "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "krajowa-inowroclaw",
    slug: "krajowa-inowroclaw",
    title: "XXXVIII Krajowa Wystawa Psów Rasowych – Inowrocław",
    type: "exhibition",
    description:
      "38. edycja krajowej wystawy psów rasowych w Inowrocławiu. Klasy otwarte dla wszystkich grup FCI.",
    longDescription:
      "Tradycyjna krajowa wystawa psów rasowych na Stadionie Miejskim w Inowrocławiu. Przyjmowane są psy wszystkich ras wpisane do ksiąg rodowodowych uznanych przez FCI. Rozpoczęcie o godzinie 10:00. Zgłoszenia przyjmowane do 10 kwietnia 2026. Na wystawie można zdobyć tytuł championa Polski (CWC) oraz cenne nagrody.",
    startDate: "2026-04-26T10:00:00.000Z",
    endDate: "2026-04-26T17:00:00.000Z",
    location: "Stadion Miejski w Inowrocławiu",
    city: "Inowrocław",
    address: "ul. Orłowska 48, Inowrocław",
    organizer: "ZKwP Oddział w Inowrocławiu",
    websiteUrl: "https://zkwp-inowroclaw.pl/wystawa-2026/",
    imageUrl:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "kwalifikacje-agility-bendzin",
    slug: "kwalifikacje-agility-bendzin",
    title: "Krajowe Zawody Agility – Kwalifikacje do Mistrzostw Świata – Będzin",
    type: "competition",
    description:
      "Krajowe zawody agility z możliwością zdobycia kwalifikacji na Mistrzostwa Świata Agility FCI 2026 w Turku.",
    longDescription:
      "Dwudniowe zawody agility na stadionie MOSiR w Będzinie. Sędziowie: Ana Beltran Bustamante (Hiszpania) i Marko Kiwihalme (Finlandia). Klasy A1, A2, A3 i jumping. To ostatnia szansa na zdobycie kwalifikacji na Mistrzostwa Świata Agility FCI 2026 w Turku (Finlandia). Obowiązują limity miejsc. Wymagana książeczka zdrowia i aktualna składka ZKwP.",
    startDate: "2026-04-25T08:00:00.000Z",
    endDate: "2026-04-26T17:00:00.000Z",
    location: "MOSiR Stadion, Będzin",
    city: "Będzin",
    address: "Stadion MOSiR, Będzin",
    organizer: "ZKwP Oddział w Będzinie",
    websiteUrl: "https://agility.agilix.dog/competitions",
    imageUrl:
      "https://images.unsplash.com/photo-1553882809-a4f57e595701?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "cacib-warszawa-maj",
    slug: "cacib-warszawa-maj",
    title: "Międzynarodowa Wystawa Psów Rasowych CACIB – Zwycięzca Polski 2026 – Warszawa",
    type: "exhibition",
    description:
      "Największa wiosenna wystawa CACIB w Warszawie z tytułem Zwycięzca Polski 2026. Ponad 2500 psów.",
    longDescription:
      "Jedna z najważniejszych wystaw w kraju – Międzynarodowa Wystawa Psów Rasowych CACIB w Warszawie, podczas której przyznawany jest prestiżowy tytuł Zwycięzca Polski 2026. Wystawa dwudniowa, oceniane są wszystkie grupy FCI. Obecność sędziów z kilkunastu krajów. Konkursy finałowe: Najlepszy Psa Wystawy, Najlepsze Młode, Weterani. Stoiska hodowlane, weterynaryjne i komercyjne.",
    startDate: "2026-05-16T09:00:00.000Z",
    endDate: "2026-05-17T18:00:00.000Z",
    location: "Warszawa",
    city: "Warszawa",
    organizer: "ZKwP Zarząd Główny",
    websiteUrl: "https://zkwp.pl/wystawy.php?rok=2026",
    imageUrl:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "weekend-wystawowy-rzeszow",
    slug: "weekend-wystawowy-rzeszow",
    title: "Rzeszowski Weekend Wystawowy – Krajowa + CACIB – Leśna Wola",
    type: "exhibition",
    description:
      "Weekend wystawowy w Leśnej Woli: sobota – wystawy krajowe, niedziela – międzynarodowa CACIB. Około 2000 psów.",
    longDescription:
      "Rzeszowski Weekend Wystawowy organizowany przez ZKwP Oddział w Rzeszowie. Sobota (23 maja): Krajowa Wystawa Psów Rasowych (wszystkie grupy) oraz Krajowa Wystawa Ras Myśliwskich. Niedziela (24 maja): Międzynarodowa Wystawa Psów Rasowych CACIB. Miejsce: Stadnina Koni Leśna Wola. Parking: 30 zł za dzień. Sędziowie z Polski i zagranicy. Konkursy finałowe i stoiska.",
    startDate: "2026-05-23T09:00:00.000Z",
    endDate: "2026-05-24T17:00:00.000Z",
    location: "Stadnina Koni Leśna Wola",
    city: "Rzeszów",
    address: "Leśna Wola 8, 36-060 Głogów Małopolski",
    organizer: "ZKwP Oddział w Rzeszowie",
    websiteUrl: "https://www.zkwp.rzeszow.pl/wystawy-2024/",
    imageUrl:
      "https://images.unsplash.com/photo-1524514587685-e4ae857c0f6c?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "oboz-nosework-czerwiec",
    slug: "oboz-nosework-czerwiec",
    title: "Obóz węchowo-fitnessowy – nosework, tropienie, dogfitness – Jura",
    type: "workshop",
    description:
      "5-dniowy obóz w Jurze Krakowsko-Częstochowskiej. Nosework, tropienie śladów, fitness psów i prawidłowa zabawa.",
    longDescription:
      "Intensywny obóz szkoleniowy w malowniczej Jurze Krakowsko-Częstochowskiej. W programie: nosework (detekcja zapachów), tropienie śladów ludzkich, poszukiwanie osób żywych i martwych, dogfitness (rozgrzewka, rozciąganie, prawidłowa postawa), zajęcia z poprawnej zabawy z psem. Prowadzący: Iwona Awencka – 25 lat doświadczenia. Zakwaterowanie w nowoczesnym ośrodku z basenem. Koszt: 2890-3150 zł. Limit miejsc.",
    startDate: "2026-05-31T10:00:00.000Z",
    endDate: "2026-06-04T16:00:00.000Z",
    location: "Jura Krakowsko-Częstochowska",
    city: "Jura",
    organizer: "Centrum Edukacji Kynologicznej Zuzik",
    websiteUrl: "https://zuzik.pl/oboz-wechowo-fitnessowy-nosework-tropienie-prawidlowa-zabawa-dogfitness-czerwiec-2026/",
    imageUrl:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "nyska-agility-cup",
    slug: "nyska-agility-cup",
    title: "Nyska Agility Cup 2026 – Hajduki Nyskie",
    type: "competition",
    description:
      "Trzydniowe oficjalne zawody agility ZKwP. Sędzia: Karel Havlíček (Czechy). Klasy A1, A2, A3, jumping i open.",
    longDescription:
      "Nyska Agility Cup 2026 – trzydniowe zawody agility organizowane przez ZKwP Oddział w Będzinie. Piątek: egzaminy (2xA1, 2xA2, 2xA3). Sobota: jumping zero x3, jumping open x2, agility open. Niedziela: jumping zero x3, jumping open, agility open, finał open. Sędzia: Karel Havlíček (Czechy). Opłata startowa: 80 zł (piątek), 180 zł (weekend). Limit miejsc. Zgłoszenia przez system Agilix.",
    startDate: "2026-06-26T14:00:00.000Z",
    endDate: "2026-06-28T17:00:00.000Z",
    location: "Hajduki Nyskie 36",
    city: "Nysa",
    address: "Hajduki Nyskie 36, 48-303 Hajduki Nyskie",
    organizer: "ZKwP Oddział w Będzinie",
    websiteUrl: "https://zawody.agilife.pl/competitions",
    imageUrl:
      "https://images.unsplash.com/photo-1553882809-a4f57e595701?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "ethoplanet-dog-camp",
    slug: "ethoplanet-dog-camp",
    title: "Ethoplanet Dog Camp – obóz szkoleniowy – Czarnowiec",
    type: "training",
    description:
      "4-dniowy obóz szkoleniowy: mantrailing, detekcja, agility, frisbee, rally-o, bitework i masaż relaksacyjny.",
    longDescription:
      "Kompleksowy obóz szkoleniowy dla psów i przewodników na Lawendowym Rancho Ethoplanet. W programie: mantrailing, detekcja zapachów, agility, frisbee, rally-o, bitework oraz masaż relaksacyjny psów. Elementy warsztatów komunikacyjnych HCCR – nauka widzenia subtelnych sygnałów psów. Prowadzenie przez cały czas trwania obozu. Koszt: 2100 zł (cena first minute do 30.04.2026). Noclegi i wyżywienie we własnym zakresie.",
    startDate: "2026-07-09T09:00:00.000Z",
    endDate: "2026-07-12T16:00:00.000Z",
    location: "Lawendowe Rancho Ethoplanet",
    city: "Czarnowiec",
    address: "Czarnowiec 28, 08-445 Osieck",
    organizer: "Ethoplanet",
    websiteUrl: "https://ethoplanet.com/warsztaty/ethoplanet-dog-camp/",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "mistrzostwa-polski-agility",
    slug: "mistrzostwa-polski-agility",
    title: "Mistrzostwa Polski Agility 2026 – Olecko",
    type: "competition",
    description:
      "Mistrzostwa Polski Agility 2026. Sędziowie: Jeremy Manno (Francja) i Esa Muotka (Finlandia). Kwalifikacje do reprezentacji.",
    longDescription:
      "Najważniejsze zawody agility w kraju – Mistrzostwa Polski Agility 2026 w Olecku. Udział mogą wziąć psy z klas A2 i A3 posiadające odpowiednią liczbę kwalifikacji. Sędziowie międzynarodowi: Jeremy Manno (Francja) i Esa Muotka (Finlandia). Zwycięzcy otrzymują tytuł Mistrza Polski i szansę reprezentowania Polski na arenie międzynarodowej. Obowiązują limity miejsc.",
    startDate: "2026-09-05T08:00:00.000Z",
    endDate: "2026-09-06T17:00:00.000Z",
    location: "Stadion w Olecku",
    city: "Olecko",
    address: "ul. Park 1, 19-400 Olecko",
    organizer: "ZKwP Komisja Agility",
    websiteUrl: "https://agility.agilix.dog/competitions",
    imageUrl:
      "https://images.unsplash.com/photo-1553882809-a4f57e595701?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "oboz-nosework-wrzesien",
    slug: "oboz-nosework-wrzesien",
    title: "Obóz nosework-dogfitness – detekcja zapachów i fitness psów – wrzesień",
    type: "workshop",
    description:
      "Zaawansowany obóz nosework i dogfitness. Trening samoregulacji, rezygnacji i detekcji zapachów w Jurze Krakowsko-Częstochowskiej.",
    longDescription:
      "Drugi w 2026 roku obóz nosework-dogfitness organizowany przez Centrum Edukacji Kynologicznej Zuzik. Program: zaawansowany nosework (detekcja zapachów, praca na różnych podłożach i w różnych warunkach), trening samoregulacji i rezygnacji, dogfitness (rozgrzewka, rozciąganie, prawidłowa postawa). Prowadząca: Iwona Awencka – 25 lat doświadczenia. Zakwaterowanie w ośrodku z basenem. Koszt: 2890-3150 zł.",
    startDate: "2026-09-14T10:00:00.000Z",
    endDate: "2026-09-18T16:00:00.000Z",
    location: "Jura Krakowsko-Częstochowska",
    city: "Jura",
    organizer: "Centrum Edukacji Kynologicznej Zuzik",
    websiteUrl: "https://zuzik.pl/oboz-nosework-dogfitness-nosework-fitnessdog-trening-samoregulacji-i-rezygnacji-wrzesien-2026/",
    imageUrl:
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "cacib-szydlowiec",
    slug: "cacib-szydlowiec",
    title: "Międzynarodowa Wystawa Psów Rasowych CACIB – Szydłowiec",
    type: "exhibition",
    description:
      "Międzynarodowa wystawa CACIB w Szydłowcu. Wystawy klubowe szpiców i retrieverów. Ponad 2000 psów.",
    longDescription:
      "Weekend wystawowy w Szydłowcu organizowany przez ZKwP Oddział w Radomiu. Sobota (30 maja): wystawy klubowe – XXXIII Klubowa Wystawa Szpiców i Psów Ras Pierwotnych oraz Klubowa Wystawa Retrieverów. Niedziela (31 maja): Międzynarodowa Wystawa Psów Rasowych CACIB. W 2025 roku wydarzenie zgromadziło ponad 2000 psów z Polski i zagranicy. Sędziowie międzynarodowi, konkursy finałowe, stoiska.",
    startDate: "2026-05-30T09:00:00.000Z",
    endDate: "2026-05-31T17:00:00.000Z",
    location: "Szydłowiec",
    city: "Szydłowiec",
    organizer: "ZKwP Oddział w Radomiu",
    websiteUrl: "https://www.zkwp-radom.pl/index.php/wystawy/wyniki-wystaw/12-wystawy",
    imageUrl:
      "https://images.unsplash.com/photo-1524514587685-e4ae857c0f6c?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
  {
    id: "wystawa-europejska-2026",
    slug: "wystawa-europejska-2026",
    title: "Europejska Wystawa Psów Rasowych 2026 – ZKwP",
    type: "exhibition",
    description:
      "Europejska Wystawa Psów Rasowych FCI 2026 – najważniejsze wydarzenie kynologiczne roku w Europie.",
    longDescription:
      "Europejska Wystawa Psów Rasowych (European Dog Show) to coroczna prestiżowa wystawa organizowana pod patronatem FCI. W 2026 roku gospodarzem jest Związek Kynologiczny w Polsce. Oczekuje się kilku tysięcy psów z całej Europy. Tytuły: Zwycięzca Europy, champion europejski. Udział biorą psy posiadające rodowody uznane przez FCI. Szczegółowe informacje na stronie ZKwP.",
    startDate: "2026-08-14T08:00:00.000Z",
    endDate: "2026-08-16T18:00:00.000Z",
    location: "TBA – Polska",
    city: "Polska",
    organizer: "ZKwP Zarząd Główny / FCI",
    websiteUrl: "https://zkwp.pl/",
    imageUrl:
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=800&q=85",
    status: "published",
  },
];

export function getAllEvents(): DogEvent[] {
  return demoEvents.filter((e) => e.status === "published");
}

export function getEventBySlug(slug: string): DogEvent | undefined {
  return demoEvents.find((e) => e.slug === slug && e.status === "published");
}

export function getUpcomingEvents(): DogEvent[] {
  const now = new Date();
  return getAllEvents().filter((e) => new Date(e.startDate) >= now);
}

export function getPastEvents(): DogEvent[] {
  const now = new Date();
  return getAllEvents().filter((e) => {
    const end = e.endDate ? new Date(e.endDate) : new Date(e.startDate);
    return end < now;
  });
}

export function getDashboardEvents(): DogEvent[] {
  return demoEvents;
}
