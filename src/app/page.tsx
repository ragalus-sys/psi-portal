import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { dogs, kennels, listings, matches } from "@/lib/demo-data";
import { pricingPlans } from "@/config/pricing";

const heroImage =
  "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=85";

const lifestyleImages = [
  "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1525253086316-d0c936c814f8?auto=format&fit=crop&w=700&q=85",
  "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=700&q=85",
];

const infoBlocks = [
  {
    title: "Profile psów z dokumentami",
    text: "Zbieraj rasę, rodowód, badania, tytuły, status hodowlany i lokalizację w jednym uporządkowanym profilu.",
    icon: FileText,
  },
  {
    title: "AI matching hodowlany",
    text: "Porównuj pary po rasie, zdrowiu, lokalizacji i ryzyku. Wynik 0-100 pomaga szybciej wybrać dobre kierunki rozmów.",
    icon: Sparkles,
  },
  {
    title: "Kontakt bez chaosu",
    text: "Ogłoszenia, zapytania o krycie i wiadomości prowadzą hodowcę od pierwszego zainteresowania do konkretnej decyzji.",
    icon: MessageCircle,
  },
];

const faqItems = [
  [
    "Dla kogo jest PSI PORTAL?",
    "Dla hodowców, właścicieli reproduktorów, właścicieli suk hodowlanych i osób szukających wiarygodnych ogłoszeń kynologicznych.",
  ],
  [
    "Czy mogę zacząć bez gotowej hodowli?",
    "Tak. Wystarczy konto i pierwszy profil psa. Profil hodowli oraz ogłoszenia można uzupełnić później.",
  ],
  [
    "Co oznacza wynik AI match?",
    "To orientacyjny score zgodności pary na podstawie danych profilu. Nie zastępuje decyzji hodowlanej ani konsultacji specjalistycznej.",
  ],
  [
    "Czy dane są publiczne?",
    "Publiczne są tylko wybrane informacje potrzebne do prezentacji profili i ogłoszeń. Panel hodowcy pozostaje dostępny po logowaniu.",
  ],
  [
    "Co będzie dalej rozwijane?",
    "Najbliższe moduły to profil hodowli, zapytania o krycie, realne wiadomości, weryfikacja dokumentów i pełniejsza analiza rodowodów.",
  ],
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <PublicHeader />

      <section className="bg-[#ffe83a]">
        <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-8 px-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em]">
              Platforma hodowlana dla psów rasowych
            </p>
            <h1 className="mt-5 text-5xl font-black leading-[0.95] md:text-7xl">
              Znajdź dobre skojarzenie bez chaosu w ogłoszeniach
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8">
              PSI PORTAL łączy profile psów, ogłoszenia, hodowle, dokumenty i
              pierwszą warstwę AI matching. Wszystko po to, żeby rozmowa o
              kryciu zaczynała się od danych, a nie od domysłów.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg" className="bg-zinc-950 text-white hover:bg-zinc-800">
                <Link href="/auth/register">
                  Załóż konto hodowcy
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-zinc-950 bg-transparent text-zinc-950 hover:bg-white/40"
              >
                <Link href="/listings">Przeglądaj ogłoszenia</Link>
              </Button>
            </div>
          </div>

          <div className="relative min-h-[460px] overflow-hidden">
            <img
              src={heroImage}
              alt="Pies prezentowany w profilu hodowlanym PSI PORTAL"
              className="absolute left-1/2 top-1/2 h-[520px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] border-[10px] border-zinc-950 object-cover shadow-2xl"
            />
            <div className="absolute bottom-8 left-3 rounded-md bg-white px-4 py-3 shadow-xl md:left-12">
              <p className="text-xs font-semibold uppercase text-zinc-500">AI match</p>
              <p className="text-3xl font-black">94%</p>
            </div>
            <div className="absolute right-2 top-8 max-w-[220px] rounded-md bg-zinc-950 px-4 py-3 text-white shadow-xl md:right-10">
              <p className="text-xs text-zinc-300">Najlepsza para demo</p>
              <p className="mt-1 font-semibold">{matches[0].male}</p>
              <p className="text-sm text-zinc-300">+ {matches[0].female}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="px-6 py-16 lg:px-16 xl:px-24">
          <p className="text-sm font-semibold text-violet-700">MVP z realnym kierunkiem</p>
          <h2 className="mt-3 max-w-xl text-4xl font-black leading-tight md:text-5xl">
            Jedno miejsce na profil psa, ogłoszenie i pierwszą selekcję partnera
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-zinc-700">
            Zamiast rozproszonych postów, wiadomości i arkuszy, hodowca dostaje
            uporządkowany panel: psy, hodowle, ogłoszenia, zapytania i statusy.
            Publiczna część portalu pomaga znaleźć oferty, a panel pozwala
            zarządzać nimi bez zgubionego kontekstu.
          </p>
          <div className="mt-8 grid gap-4">
            {infoBlocks.map((item) => (
              <div key={item.title} className="grid grid-cols-[44px_1fr] gap-4 border-l-2 border-zinc-950 pl-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-violet-200">
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-zinc-700">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid min-h-[520px] grid-cols-3 bg-violet-300">
          {lifestyleImages.map((image, index) => (
            <img
              key={image}
              src={image}
              alt={`Codzienne życie z psem ${index + 1}`}
              className="h-full w-full object-cover"
            />
          ))}
        </div>
      </section>

      <section className="bg-zinc-950 px-6 py-16 text-white lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold text-violet-300">Aktualne ogłoszenia</p>
            <h2 className="mt-3 text-4xl font-black md:text-5xl">Hity dnia</h2>
            <p className="mt-4 leading-7 text-zinc-300">
              Przeglądaj reproduktory, planowane mioty i profile wymagające
              weryfikacji. To jeszcze wersja MVP, ale pokazuje docelowy rytm
              pracy portalu.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {listings.slice(0, 3).map((listing) => (
              <article key={listing.id} className="overflow-hidden rounded-lg border border-white/10 bg-white/5">
                <img src={listing.image} alt="" className="aspect-[4/3] w-full object-cover" />
                <div className="p-4">
                  <div className="flex items-center justify-between gap-3 text-xs text-zinc-300">
                    <span>{listing.type}</span>
                    <span>{listing.status}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold">{listing.title}</h3>
                  <p className="mt-2 flex items-center gap-1 text-sm text-zinc-300">
                    <MapPin className="h-4 w-4" />
                    {listing.city} / {listing.breed}
                  </p>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild className="bg-violet-400 text-zinc-950 hover:bg-violet-300">
              <Link href="/listings">Pokaż wszystkie ogłoszenia</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-4xl font-black md:text-5xl">Co dostajesz w portalu?</h2>
            <p className="mt-4 leading-7 text-zinc-700">
              PSI PORTAL ma być centrum pracy hodowlanej: od pierwszego profilu
              psa, przez ogłoszenie, po rozmowę i dokumenty.
            </p>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["Profile psów", `${dogs.length} rekordy demo`, CheckCircle2],
              ["Hodowle", `${kennels.length} profile startowe`, ShieldCheck],
              ["Matching", "score i ryzyko pary", Sparkles],
              ["Zapytania", "kontakt w panelu", HeartHandshake],
            ].map(([title, text, Icon]) => (
              <div key={title as string} className="rounded-lg border border-zinc-200 bg-white p-5">
                <Icon className="h-6 w-6 text-violet-700" />
                <h3 className="mt-4 text-lg font-bold">{title as string}</h3>
                <p className="mt-1 text-sm text-zinc-600">{text as string}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-violet-200 px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h2 className="text-4xl font-black md:text-5xl">Wybierz tempo rozwoju hodowli</h2>
            <p className="mt-4 text-zinc-700">
              Pakiety są przygotowane pod model freemium, promocje ogłoszeń i
              zaawansowane narzędzia dla aktywnych hodowców.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {pricingPlans.slice(0, 3).map((plan) => (
              <article
                key={plan.name}
                className="rounded-lg border-2 border-zinc-950 bg-white p-6 shadow-[8px_8px_0_#18181b]"
              >
                <p className="text-sm font-semibold text-violet-700">
                  {"badge" in plan ? plan.badge : "Start"}
                </p>
                <h3 className="mt-3 text-2xl font-black">{plan.name}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-600">{plan.description}</p>
                <p className="mt-6 text-3xl font-black">
                  {plan.price.monthly === 0
                    ? "0 PLN"
                    : `${plan.price.monthly} PLN / mies.`}
                </p>
                <div className="mt-6 grid gap-3">
                  {plan.features.slice(0, 4).map((feature) => (
                    <p key={feature} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 text-violet-700" />
                      {feature}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild className="bg-zinc-950 text-white hover:bg-zinc-800">
              <Link href="/pricing">Porównaj pakiety</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="flex min-h-[360px] flex-col justify-center bg-[#f1e3ff] px-6 py-14 lg:px-16 xl:px-24">
          <p className="text-sm font-semibold text-violet-700">Dla nowych hodowców</p>
          <h2 className="mt-3 text-4xl font-black leading-tight">
            Zacznij od jednego psa i jednego dobrego ogłoszenia
          </h2>
          <p className="mt-4 max-w-xl leading-7 text-zinc-700">
            Nie musisz mieć kompletnego archiwum. Dodaj podstawowe dane,
            rodowód, badania i status, a portal pomoże zbudować czytelną
            prezentację.
          </p>
          <div className="mt-6">
            <Button asChild className="bg-violet-500 text-white hover:bg-violet-600">
              <Link href="/dashboard/dogs/new">Dodaj profil psa</Link>
            </Button>
          </div>
        </div>
        <img
          src="https://images.unsplash.com/photo-1507146426996-ef05306b995a?auto=format&fit=crop&w=1200&q=85"
          alt="Pies gotowy do prezentacji w portalu"
          className="h-full min-h-[360px] w-full object-cover"
        />
      </section>

      <section className="px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="text-center">
            <h2 className="text-4xl font-black">Często zadawane pytania</h2>
            <p className="mt-4 text-sm leading-6 text-zinc-600">
              Krótkie odpowiedzi na pytania, które najczęściej pojawiają się
              przed pierwszym użyciem portalu.
            </p>
          </div>
          <div className="mt-10 divide-y divide-zinc-200 border-y border-zinc-200">
            {faqItems.map(([question, answer]) => (
              <details key={question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {question}
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-zinc-300 text-sm group-open:bg-zinc-950 group-open:text-white">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-zinc-600">{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-violet-400 px-6 py-14 text-center text-zinc-950 lg:px-8">
        <h2 className="text-4xl font-black">Buduj wiarygodność hodowli od pierwszego profilu</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7">
          Dodaj psa, wystaw ogłoszenie i zacznij porządkować komunikację z
          osobami zainteresowanymi kryciem lub miotem.
        </p>
        <div className="mt-7">
          <Button asChild className="bg-zinc-950 text-white hover:bg-zinc-800">
            <Link href="/auth/register">Rozpocznij w PSI PORTAL</Link>
          </Button>
        </div>
      </section>


    </main>
  );
}
