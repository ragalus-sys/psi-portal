export interface Kennel {
  slug: string;
  name: string;
  owner: string;
  city: string;
  voivodeship: string;
  established: number;
  fciRegistration?: string;
  breeds: string[];
  dogs: number;
  rating: number;
  verified: boolean;
  description: string;
  longDescription?: string;
  image: string;
  images?: string[];
  email?: string;
  phone?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  facilities?: string[];
  achievements?: string[];
}

const kennelData: Kennel[] = [
  {
    slug: "golden-star",
    name: "Golden Star FCI",
    owner: "Jan Kowalski",
    city: "Warszawa",
    voivodeship: "mazowieckie",
    established: 2015,
    fciRegistration: "ZKwP/1234/2015",
    breeds: ["Golden retriever", "Labrador retriever"],
    dogs: 8,
    rating: 4.9,
    verified: true,
    description: "Profesjonalna hodowla golden retrieverów i labradorów z wieloletnim doświadczeniem i doskonałymi wynikami hodowlanymi.",
    longDescription: "Hodowla Golden Star FCI powstała w 2015 roku z pasji do golden retrieverów i labradorów. Naszym celem jest hodowla psów o doskonałym charakterze, zdrowiu i eksterierze zgodnym ze wzorcem FCI. Wszystkie nasze psy posiadają pełne badania zdrowotne (HD, ED, oczy, serce) oraz aktualne tytuły wystawowe. Stawiamy na jakość, nie ilość – każdy miot jest starannie planowany z uwzględnieniem zgodności genetycznej i temperamentu. Nasi szczenięta trafiają do nowych domów z kompletem dokumentów, książeczką zdrowia i wsparciem hodowcy na całe życie.",
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1612531386530-97286d97c2b2?auto=format&fit=crop&w=900&q=85",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
    ],
    email: "kontakt@goldenstar.pl",
    phone: "+48 601 234 567",
    website: "https://goldenstar.pl",
    facebook: "goldenstar.fci",
    instagram: "goldenstar_fci",
    facilities: ["Wybieg zewnętrzny", "Szczeniętarnia", "Pokój socjalny", "Samochód przystosowany"],
    achievements: [
      "Mistrz Polski 2023",
      "Krajowy Champion Piękności",
      "Najlepszy reproduktor 2022",
    ],
  },
  {
    slug: "amber-field",
    name: "Amber Field",
    owner: "Anna Nowak",
    city: "Poznań",
    voivodeship: "wielkopolskie",
    established: 2018,
    fciRegistration: "ZKwP/5678/2018",
    breeds: ["Labrador retriever"],
    dogs: 5,
    rating: 4.8,
    verified: true,
    description: "Kameralna hodowla labradorów retrieverów zorientowana na zdrowie i temperament psów.",
    longDescription: "Amber Field to rodzinna hodowla labradorów retrieverów z Poznania. Od 2018 roku skupiamy się na hodowli psów o zrównoważonym temperamencie, doskonałym zdrowiu i pięknym eksterierze. Nasze labradory to przede wszystkim psy rodzinne, ale z powodzeniem zdobywają także laury na wystawach krajowych i zagranicznych. Każdy pies w naszej hodowli posiada pełne badania profilaktyczne. Przy doborze par kierujemy się nie tylko zgodnością rodowodową, ale przede wszystkim zdrowiem i charakterem.",
    image: "https://images.unsplash.com/photo-1529472119196-cb724127a98e?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1561037404-61cd46aa615b?auto=format&fit=crop&w=900&q=85",
    ],
    email: "amber.field@example.com",
    phone: "+48 602 345 678",
    facebook: "amberfield.labradory",
    facilities: ["Ogród", "Wybieg", "Miejsce do socjalizacji"],
    achievements: ["Wicemistrz Polski 2023", "CACIB 2022"],
  },
  {
    slug: "wilczy-parow",
    name: "Wilczy Parów",
    owner: "Piotr Wiśniewski",
    city: "Wrocław",
    voivodeship: "dolnośląskie",
    established: 2010,
    fciRegistration: "ZKwP/9012/2010",
    breeds: ["Owczarek niemiecki", "Owczarek belgijski"],
    dogs: 12,
    rating: 4.7,
    verified: true,
    description: "Specjalistyczna hodowla owczarków niemieckich i belgijskich z linii użytkowej i wystawowej.",
    longDescription: "Wilczy Parów to hodowla z ponad 15-letnią tradycją, specjalizująca się w owczarkach niemieckich i belgijskich. Nasze psy łączą cechy psów pracujących z doskonałym eksterierem wystawowym. Wielokrotnie nagradzane na wystawach krajowych i międzynarodowych, a także z powodzeniem pracujące w sportach obronnych i posłuszeństwie. Kładziemy ogromny nacisk na stabilność psychiczną i zdrowie naszych psów. Współpracujemy z najlepszymi ośrodkami szkoleniowymi w kraju.",
    image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1553882809-a4f57e595701?auto=format&fit=crop&w=900&q=85",
    ],
    email: "kontakt@wilczyparow.pl",
    phone: "+48 603 456 789",
    website: "https://wilczyparow.pl",
    facebook: "wilczyparow",
    facilities: ["Duży wybieg", "Tor przeszkód", "Sala treningowa", "Basen"],
    achievements: [
      "Mistrz Polski IPO 2023",
      "Mistrz Polski 2022",
      "CACIB 2023",
      "Krajowy Champion Piękności",
    ],
  },
  {
    slug: "morska-ostroga",
    name: "Morska Ostroga",
    owner: "Katarzyna Lis",
    city: "Gdańsk",
    voivodeship: "pomorskie",
    established: 2020,
    breeds: ["Siberian husky", "Alaskan malamute"],
    dogs: 6,
    rating: 4.6,
    verified: true,
    description: "Nadbałtycka hodowla psów zaprzęgowych z pasją do psich sportów zimowych.",
    longDescription: "Morska Ostroga to hodowla położona nad Zatoką Gdańską, specjalizująca się w psach zaprzęgowych – Siberian husky i Alaskan malamute. Jesteśmy aktywnymi zawodnikami sportów zaprzęgowych, a nasze psy regularnie startują w zawodach na terenie całej Polski i Europy. Stawiamy na psy o mocnej psychice, doskonałej kondycji i przyjaznym nastawieniu do ludzi. Każdy pies przed przejściem do hodowli przechodzi kompleksowe badania zdrowotne i testy psychiczne.",
    image: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1517423738875-5ce310acd3da?auto=format&fit=crop&w=900&q=85",
    ],
    email: "morska.ostroga@example.com",
    phone: "+48 604 567 890",
    instagram: "morska_ostroga",
    facilities: ["Wybieg", "Bieżnia", "Zaprzęg", "Magazyn sprzętu"],
    achievements: ["Mistrz Polski Zaprzęgów 2023", "Srebrny medal Puchar Polski"],
  },
  {
    slug: "tatra-pastuszek",
    name: "Tatra Pastuszek",
    owner: "Marek Zieliński",
    city: "Zakopane",
    voivodeship: "małopolskie",
    established: 2008,
    fciRegistration: "ZKwP/3456/2008",
    breeds: ["Owczarek podhalański"],
    dogs: 4,
    rating: 4.9,
    verified: true,
    description: "Tradycyjna hodowla owczarków podhalańskich u podnóża Tatr. Psy stróżujące i rodzinne.",
    longDescription: "Tatra Pastuszek to hodowla z ponad 15-letnim doświadczeniem w hodowli owczarków podhalańskich. Mieszkamy u podnóża Tatr, gdzie nasi psi towarzysze mają idealne warunki do życia i pracy. Specjalizujemy się w psach o silnym instynkcie stróżującym, ale zrównoważonym charakterze, doskonałych zarówno jako stróże posesji, jak i psy rodzinne. Współpracujemy z Tatrzańskim Parkiem Narodowym przy ochronie stad owiec, kontynuując tradycyjne przeznaczenie rasy.",
    image: "https://images.unsplash.com/photo-1554692918-08fa0fdc9db3?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=900&q=85",
    ],
    email: "tatra.pastuszek@example.com",
    phone: "+48 605 678 901",
    facebook: "tatrapastuszek",
    facilities: ["Górski wybieg", "Schronienie", "Pastwisko"],
    achievements: ["Mistrz Polski 2021", "CACIB 2022", "Tytuł Championa Polski"],
  },
  {
    slug: "krakowska-rudawa",
    name: "Krakowska Rudawa",
    owner: "Agnieszka Wójcik",
    city: "Kraków",
    voivodeship: "małopolskie",
    established: 2019,
    breeds: ["Golden retriever", "Flat coated retriever"],
    dogs: 7,
    rating: 4.7,
    verified: false,
    description: "Młoda, dynamiczna hodowla retrieverów w Krakowie z nowoczesnym podejściem do hodowli.",
    longDescription: "Krakowska Rudawa powstała w 2019 roku z miłości do golden retrieverów i flat coated retrieverów. Choć jesteśmy młodą hodowlą, nasze psy już zdobywają pierwsze sukcesy wystawowe. Stawiamy na nowoczesne metody hodowli, badania genetyczne i odpowiedzialne rozmnażanie. Nasze psy są przede wszystkim członkami naszych rodzin – wychowują się w domu, mają stały kontakt z ludźmi i innymi zwierzętami. Jesteśmy w trakcie pełnej weryfikacji ZKwP.",
    image: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=85",
    ],
    email: "krakowska.rudawa@example.com",
    phone: "+48 606 789 012",
    instagram: "krakowska_rudawa",
    facilities: ["Ogród", "Wybieg", "Pokój hodowlany"],
    achievements: ["CAC 2023", "Najlepszy junior 2023"],
  },
  {
    slug: "baltycki-wiatr",
    name: "Bałtycki Wiatr",
    owner: "Tomasz Adamczyk",
    city: "Szczecin",
    voivodeship: "zachodniopomorskie",
    established: 2016,
    fciRegistration: "ZKwP/7890/2016",
    breeds: ["Rhodesian ridgeback", "Dog niemiecki"],
    dogs: 6,
    rating: 4.5,
    verified: true,
    description: "Hodowla rhodesian ridgebacków i dogów niemieckich z zachodniopomorskiego.",
    longDescription: "Bałtycki Wiatr to hodowla z Szczecina specjalizująca się w rasach dużych i olbrzymich – rhodesian ridgeback i dog niemiecki. Od 2016 roku konsekwentnie budujemy renomę hodowli stawiającej na zdrowie, prawidłową budowę i stabilny charakter. Nasze psy regularnie uczestniczą w wystawach krajowych i zagranicznych, zdobywając wysokie oceny. Ze względu na specyfikę ras, kładziemy szczególny nacisk na badania dysplazji stawów i układu kostnego.",
    image: "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1551446591-1425f4fb283d?auto=format&fit=crop&w=900&q=85",
    ],
    email: "baltycki.wiatr@example.com",
    phone: "+48 607 890 123",
    facilities: ["Duży wybieg", "Basen", "Sala hodowlana"],
    achievements: ["CACIB 2023", "Krajowy Champion"],
  },
  {
    slug: "lesny-zakatek",
    name: "Leśny Zakątek",
    owner: "Ewa Kamińska",
    city: "Białystok",
    voivodeship: "podlaskie",
    established: 2017,
    breeds: ["Beagle", "Jack Russell terrier"],
    dogs: 9,
    rating: 4.4,
    verified: false,
    description: "Hodowla psów myśliwskich i terierów w sercu Podlasia, z dostępem do rozległych terenów leśnych.",
    longDescription: "Leśny Zakątek to hodowla położona w spokojnej okolicy Białegostoku, otoczona lasami i łąkami. Specjalizujemy się w beagle i jack russell terrierach – rasach o żywym temperamencie i silnym instynkcie łowieckim. Nasze psy mają idealne warunki do wybiegania się i realizacji swoich naturalnych potrzeb. Kładziemy nacisk na socjalizację i wychowanie szczeniąt od pierwszych dni życia. Jesteśmy w trakcie weryfikacji przez ZKwP.",
    image: "https://images.unsplash.com/photo-1529429617124-95b109e86bb8?auto=format&fit=crop&w=900&q=85",
    images: [
      "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=900&q=85",
    ],
    email: "lesny.zakatek@example.com",
    phone: "+48 608 901 234",
    facilities: ["Las", "Wybieg", "Teren do pracy węchowej"],
    achievements: ["Wyróżnienie na wystawie krajowej 2022"],
  },
];

export function getAllKennels(): Kennel[] {
  return kennelData;
}

export function getKennelBySlug(slug: string): Kennel | undefined {
  return kennelData.find((k) => k.slug === slug);
}

export function getKennelImage(slug: string): string {
  const kennel = kennelData.find((k) => k.slug === slug);
  return kennel?.image || "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=900&q=85";
}

export function getVoivodeships(): string[] {
  return [...new Set(kennelData.map((k) => k.voivodeship))].sort();
}
