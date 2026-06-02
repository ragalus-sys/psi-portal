import { PublicHeader } from "@/components/public-header";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Polityka prywatności",
  description: "Polityka prywatności PSI PORTAL – zasady przetwarzania danych osobowych użytkowników portalu hodowlanego.",
  openGraph: {
    title: "Polityka prywatności | PSI PORTAL",
    description: "Dowiedz się, jak PSI PORTAL chroni Twoje dane osobowe.",
    url: "/polityka-prywatnosci",
  },
  alternates: {
    canonical: `${siteConfig.url}/polityka-prywatnosci`,
  },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-3xl px-6 py-16 lg:px-8">
        <p className="text-sm font-medium text-primary">Informacje prawne</p>
        <h1 className="mt-3 text-4xl font-bold">Polityka prywatności</h1>
        <p className="mt-2 text-sm text-muted-foreground">Ostatnia aktualizacja: 1 stycznia 2026</p>

        <div className="mt-10 space-y-8 text-sm leading-7 text-zinc-700">
          <section>
            <h2 className="text-xl font-bold text-zinc-950">1. Administrator danych</h2>
            <p className="mt-3">
              Administratorem danych osobowych użytkowników portalu PSI PORTAL jest
              PSI PORTAL Team z siedzibą w Warszawie. W sprawach związanych z ochroną
              danych możesz skontaktować się poprzez formularz kontaktowy lub adres
              email: <a href="mailto:rodo@psiportal.pl" className="text-primary underline">rodo@psiportal.pl</a>.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">2. Zakres zbieranych danych</h2>
            <p className="mt-3">Podczas rejestracji i korzystania z portalu zbieramy następujące dane:</p>
            <ul className="mt-3 grid gap-2">
              <li>– Imię i nazwisko</li>
              <li>– Adres email</li>
              <li>– Miasto i województwo (opcjonalnie)</li>
              <li>– Dane profilowe psów i hodowli (podawane dobrowolnie)</li>
              <li>– Dane dotyczące aktywności na portalu</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">3. Cel przetwarzania</h2>
            <p className="mt-3">Dane osobowe przetwarzane są w celu:</p>
            <ul className="mt-3 grid gap-2">
              <li>– Założenia i utrzymania konta użytkownika</li>
              <li>– Prezentacji profili psów i hodowli</li>
              <li>– Publikacji ogłoszeń</li>
              <li>– Działania narzędzia AI Matching</li>
              <li>– Komunikacji między użytkownikami</li>
              <li>– Wystawiania faktur i obsługi płatności</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">4. Podstawa prawna</h2>
            <p className="mt-3">
              Dane przetwarzane są na podstawie zgody użytkownika (art. 6 ust. 1 lit. a RODO),
              niezbędności do wykonania umowy (art. 6 ust. 1 lit. b RODO) oraz prawnie
              uzasadnionego interesu administratora (art. 6 ust. 1 lit. f RODO).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">5. Udostępnianie danych</h2>
            <p className="mt-3">
              Dane użytkowników nie są sprzedawane ani udostępniane podmiotom trzecim
              w celach marketingowych. Wybrane dane profilowe (imię, miasto, informacje
              o psach) są publicznie widoczne dla innych użytkowników portalu.
            </p>
            <p className="mt-3">
              Dane mogą być przekazywane podmiotom przetwarzającym na zlecenie
              administratora (dostawcy hostingu, operatorzy płatności) wyłącznie
              w niezbędnym zakresie.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">6. Prawa użytkownika</h2>
            <p className="mt-3">Użytkownik ma prawo do:</p>
            <ul className="mt-3 grid gap-2">
              <li>– Dostępu do swoich danych</li>
              <li>– Sprostowania danych</li>
              <li>– Usunięcia danych (prawo do bycia zapomnianym)</li>
              <li>– Ograniczenia przetwarzania</li>
              <li>– Przenoszenia danych</li>
              <li>– Cofnięcia zgody w dowolnym momencie</li>
              <li>– Wniesienia skargi do Prezesa UODO</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">7. Pliki cookies</h2>
            <p className="mt-3">
              Portal wykorzystuje pliki cookies niezbędne do prawidłowego działania
              (sesyjne) oraz funkcjonalne. Nie wykorzystujemy cookies reklamowych
              ani śledzących innych niż niezbędne do analizy ruchu.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-zinc-950">8. Kontakt</h2>
            <p className="mt-3">
              We wszystkich sprawach związanych z ochroną danych osobowych prosimy
              o kontakt poprzez stronę <a href="/kontakt" className="text-primary underline">Kontakt</a> lub email: <a href="mailto:rodo@psiportal.pl" className="text-primary underline">rodo@psiportal.pl</a>.
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
