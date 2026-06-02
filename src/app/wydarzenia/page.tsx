import { Calendar } from "lucide-react";
import { PublicHeader } from "@/components/public-header";
import { EventList } from "@/components/event-list";
import { getAllEvents } from "@/data/events";

export const metadata = {
  title: "Wydarzenia",
  description:
    "Kalendarz wydarzeń kynologicznych: wystawy, konkursy, szkolenia, warsztaty, seminaria i spotkania dla hodowców i miłośników psów.",
};

export default function WydarzeniaPage() {
  const events = getAllEvents();

  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="border-b bg-secondary/45">
        <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
            <div>
              <p className="text-sm font-medium text-primary">Kalendarz kynologiczny</p>
              <h1 className="mt-3 text-4xl font-bold">Wydarzenia</h1>
              <p className="mt-4 max-w-2xl text-muted-foreground">
                Przeglądaj wystawy, konkursy, szkolenia, warsztaty, seminaria i
                spotkania ze świata psów rasowych. Filtruj po typie, mieście i dacie.
              </p>
            </div>
          </div>
          <div className="mt-6">
            <EventList initialEvents={events} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-8">
        <div className="mt-6 flex items-center gap-3 rounded-lg border bg-card p-5">
          <Calendar className="h-5 w-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            Wydarzenia aktualizowane automatycznie co 6 godzin. Organizatorzy mogą
            dodawać wydarzenia z poziomu panelu dashboard.
          </p>
        </div>
      </section>
    </main>
  );
}
