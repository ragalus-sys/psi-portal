import { PublicHeader } from "@/components/public-header";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Regulamin",
  description: "Regulamin korzystania z portalu PSI PORTAL – platformy hodowlanej dla psów rasowych.",
  openGraph: {
    title: "Regulamin | PSI PORTAL",
    description: "Regulamin korzystania z portalu PSI PORTAL.",
    url: "/regulamin",
  },
  alternates: {
    canonical: `${siteConfig.url}/regulamin`,
  },
};

export default function RegulaminPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <p className="text-sm font-medium text-primary">Informacje prawne</p>
        <h1 className="mt-3 text-4xl font-bold">Regulamin</h1>
        <p className="mt-2 text-sm text-muted-foreground">Ostatnia aktualizacja: 1 stycznia 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-zinc-700">
          <section>
            <h2 className="text-xl font-bold text-zinc-950">1. Postanowienia ogólne</h2>
            <p className="mt-3">
              Niniejszy regulamin określa zasady korzystania z portalu PSI PORTAL
              dostępnego pod adresem {siteConfig.url}. Portal prowadzony jest przez
              PSI PORTAL Team z siedzibą w Warszawie.
            </p>
            <p className="mt-3">
              Korzystanie z portalu oznacza akceptację niniejszego regulaminu.
              Użytkownik zobowiązuje się do przestrzegania jego postanowień oraz
              obowiązujących przepisów prawa.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">2. Definicje</h2>
            <ul className="mt-3 grid gap-2">
              <li><strong>Portal</strong> – serwis internetowy PSI PORTAL umożliwiający tworzenie profili psów, hodowli, ogłoszeń oraz korzystanie z narzędzi AI matching.</li>
              <li><strong>Użytkownik</strong> – osoba fizyczna posiadająca konto w portalu.</li>
              <li><strong>Hodowca</strong> – użytkownik prowadzący hodowlę psów rasowych.</li>
              <li><strong>Ogłoszenie</strong> – treść publikowana w portalu przez użytkownika.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">3. Rejestracja i konto</h2>
            <p className="mt-3">
              Rejestracja w portalu jest dobrowolna i bezpłatna. Użytkownik zobowiązany
              jest do podania prawdziwych danych oraz ich aktualizacji. Za bezpieczeństwo
              hasła odpowiada użytkownik.
            </p>
            <p className="mt-3">
              Portal zastrzega sobie prawo do usunięcia konta naruszającego regulamin
              lub przepisy prawa bez wcześniejszego powiadomienia.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">4. Ogłoszenia i profile</h2>
            <p className="mt-3">
              Użytkownik ponosi pełną odpowiedzialność za treść publikowanych ogłoszeń
              i profili. Zabronione jest publikowanie treści niezgodnych z prawem,
              wprowadzających w błąd lub naruszających dobra osób trzecich.
            </p>
            <p className="mt-3">
              Portal nie weryfikuje danych hodowlanych ani dokumentów zdrowotnych
              publikowanych przez użytkowników.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">5. AI Matching</h2>
            <p className="mt-3">
              Narzędzie AI Matching służy wyłącznie do celów informacyjnych. Wyniki
              dopasowania nie stanowią rekomendacji hodowlanej ani konsultacji
              specjalistycznej. Decyzje hodowlane należą wyłącznie do użytkownika.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">6. Płatności</h2>
            <p className="mt-3">
              Wybrane funkcje portalu mogą być płatne. Opłaty są pobierane z góry
              za okresy miesięczne lub roczne. Niewykorzystany okres nie podlega
              zwrotowi, chyba że przepisy prawa stanowią inaczej.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">7. Ochrona danych</h2>
            <p className="mt-3">
              Szczegółowe informacje o przetwarzaniu danych osobowych znajdują się
              w Polityce prywatności. Portal stosuje zabezpieczenia techniczne
              i organizacyjne chroniące dane użytkowników.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">8. Postanowienia końcowe</h2>
            <p className="mt-3">
              Portal zastrzega sobie prawo do zmiany regulaminu. Użytkownicy zostaną
              powiadomieni o zmianach z co najmniej 14-dniowym wyprzedzeniem.
              W sprawach nieuregulowanych zastosowanie mają przepisy prawa polskiego.
            </p>
            <p className="mt-3">
              Wszelkie spory rozstrzygane będą przez sąd właściwy dla siedziby
              prowadzącego portal.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
