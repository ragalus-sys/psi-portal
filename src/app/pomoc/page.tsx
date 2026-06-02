import Link from "next/link";
import { ArrowRight, Dog, FileText, HeartHandshake, MessageCircle, Search, Sparkles, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Pomoc",
  description: "Pomoc i najczęściej zadawane pytania dotyczące portalu PSI PORTAL – platformy hodowlanej dla psów rasowych.",
  openGraph: {
    title: "Pomoc | PSI PORTAL",
    description: "Znajdź odpowiedzi na najczęstsze pytania dotyczące portalu.",
    url: "/pomoc",
  },
  alternates: {
    canonical: `${siteConfig.url}/pomoc`,
  },
};

const helpSections = [
  {
    icon: UserPlus,
    title: "Pierwsze kroki",
    items: [
      ["Jak założyć konto?", "Rejestracja jest bezpłatna. Kliknij „Załóż konto” w prawym górnym rogu, podaj imię, email i hasło. Po rejestracji możesz od razu dodać profil psa."],
      ["Czy mogę zacząć bez hodowli?", "Tak. Wystarczy konto i profil psa. Profil hodowli oraz ogłoszenia możesz dodać później."],
      ["Jak dodać profil psa?", "Zaloguj się, przejdź do Dashboard > Moje psy > Nowy profil. Wypełnij podstawowe dane: imię, rasę, płeć, wiek i status."],
    ],
  },
  {
    icon: FileText,
    title: "Profile i dokumenty",
    items: [
      ["Jakie dokumenty mogę dodać?", "Możesz dodać wyniki badań zdrowotnych (HD, ED, oczy, DNA), numery rodowodów, tytuły wystawowe i osiągnięcia."],
      ["Kto widzi moje dane?", "Publiczne są tylko wybrane informacje potrzebne do prezentacji profilu. Panel hodowcy jest dostępny po zalogowaniu."],
      ["Czy mogę edytować profil psa?", "Tak. W dowolnym momencie możesz edytować dane swojego psa w panelu Dashboard > Moje psy."],
    ],
  },
  {
    icon: Sparkles,
    title: "AI Matching",
    items: [
      ["Jak działa AI Matching?", "AI analizuje zgodność pary na podstawie rasy, zdrowia, lokalizacji i ryzyka genetycznego. Wynik 0–100 pomaga wybrać dobre kierunki rozmów."],
      ["Czy wynik AI to rekomendacja?", "Nie. To orientacyjny score zgodności. Nie zastępuje decyzji hodowlanej ani konsultacji ze specjalistą."],
      ["Ile mam darmowych dopasowań?", "W planie Starter masz 3 dopasowania miesięcznie. Plany Hodowca i Premium mają nielimitowane dopasowania."],
    ],
  },
  {
    icon: HeartHandshake,
    title: "Krycie i mioty",
    items: [
      ["Jak wystawić ogłoszenie o kryciu?", "Przejdź do Dashboard > Ogłoszenia > Nowe ogłoszenie. Wybierz typ, wypełnij dane i opublikuj."],
      ["Jak odpowiadać na zapytania?", "Zapytania o krycie pojawiają się w Dashboard > Wiadomości. Możesz tam prowadzić rozmowę z zainteresowaną osobą."],
      ["Czy mogę planować mioty?", "Tak. Ogłoszenie typu „Planowany miot” pozwala zapowiedzieć przyszły miot i zbierać zapytania."],
    ],
  },
  {
    icon: MessageCircle,
    title: "Komunikacja",
    items: [
      ["Jak działa system wiadomości?", "Wiadomości między użytkownikami działają w panelu Dashboard. W planie Starter masz 5 wiadomości dziennie."],
      ["Czy mogę otrzymywać powiadomienia?", "Tak. Powiadomienia o nowych zapytaniach i wiadomościach możesz skonfigurować w Dashboard > Ustawienia > Powiadomienia."],
      ["Jak skontaktować się z hodowcą?", "Na profilu hodowcy lub w ogłoszeniu kliknij „Kontakt” lub „Zapytaj”, aby wysłać wiadomość."],
    ],
  },
  {
    icon: Search,
    title: "Wyszukiwanie",
    items: [
      ["Jak znaleźć ogłoszenia?", "Na stronie Ogłoszenia możesz wyszukiwać po rasie, mieście lub tytule. Użyj filtrów, aby zawęzić wyniki."],
      ["Jak znaleźć hodowlę?", "Katalog hodowli dostępny jest na stronie Hodowle. Możesz przeglądać profile i kontaktować się z hodowcami."],
      ["Jak znaleźć rasę psa?", "Alfabetyczny spis ras znajdziesz na stronie Rasy psów. Każda rasa ma opis, zdjęcia i dane hodowlane."],
    ],
  },
];

export default function PomocPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="border-b bg-secondary/45">
        <div className="mx-auto max-w-3xl px-6 py-16 text-center lg:px-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-violet-100">
            <Dog className="h-8 w-8 text-violet-700" />
          </div>
          <h1 className="mt-6 text-4xl font-bold">Centrum pomocy</h1>
          <p className="mt-4 text-muted-foreground">
            Znajdź odpowiedzi na najczęściej zadawane pytania. Jeśli nie znajdziesz
            tutaj rozwiązania,{" "}
            <Link href="/kontakt" className="text-primary underline">skontaktuj się z nami</Link>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-16 lg:px-8">
        <div className="grid gap-12">
          {helpSections.map((section) => (
            <section key={section.title}>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-md bg-violet-100">
                  <section.icon className="h-5 w-5 text-violet-700" />
                </div>
                <h2 className="text-2xl font-bold">{section.title}</h2>
              </div>
              <div className="mt-6 grid gap-4">
                {section.items.map(([question, answer]) => (
                  <details key={question} className="group rounded-lg border bg-card">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold">
                      {question}
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-sm group-open:bg-zinc-950 group-open:text-white">
                        +
                      </span>
                    </summary>
                    <p className="border-t px-5 py-4 text-sm leading-7 text-muted-foreground">
                      {answer}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-16 rounded-lg border bg-card p-8 text-center">
          <h2 className="text-2xl font-bold">Nadal potrzebujesz pomocy?</h2>
          <p className="mt-3 text-muted-foreground">
            Nasz zespół chętnie odpowie na Twoje pytania. Skontaktuj się z nami
            przez formularz lub social media.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/kontakt">
                <MessageCircle className="h-4 w-4" />
                Formularz kontaktowy
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={siteConfig.links.facebook} target="_blank" rel="noopener noreferrer">
                Facebook
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href={siteConfig.links.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
