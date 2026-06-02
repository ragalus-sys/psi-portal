import Link from "next/link";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PublicHeader } from "@/components/public-header";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Kontakt",
  description: "Skontaktuj się z zespołem PSI PORTAL – platformy hodowlanej dla psów rasowych.",
  openGraph: {
    title: "Kontakt | PSI PORTAL",
    description: "Masz pytanie? Skontaktuj się z nami.",
    url: "/kontakt",
  },
  alternates: {
    canonical: `${siteConfig.url}/kontakt`,
  },
};

export default function KontaktPage() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-medium text-primary">Masz pytanie?</p>
          <h1 className="mt-3 text-4xl font-bold">Kontakt</h1>
          <p className="mt-4 text-muted-foreground">
            Napisz do nas – odpowiemy najszybciej jak to możliwe. Jeśli masz
            pytania techniczne, sprawdź najpierw{" "}
            <Link href="/pomoc" className="text-primary underline">stronę pomocy</Link>.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_400px]">
          <form className="space-y-5 rounded-lg border bg-card p-6">
            <div className="grid gap-2">
              <Label htmlFor="name">Imię i nazwisko</Label>
              <Input id="name" placeholder="Jan Kowalski" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="email">Adres email</Label>
              <Input id="email" type="email" placeholder="jan@example.com" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="subject">Temat</Label>
              <Input id="subject" placeholder="Temat wiadomości" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">Wiadomość</Label>
              <textarea
                id="message"
                rows={6}
                className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Opisz swoją sprawę..."
              />
            </div>
            <Button type="button" className="w-full sm:w-auto">
              <Mail className="h-4 w-4" />
              Wyślij wiadomość
            </Button>
            <p className="text-xs text-muted-foreground">
              Formularz jest obecnie w wersji demonstracyjnej. W rzeczywistości
              wiadomość zostałaby wysłana na adres kontaktowy portalu.
            </p>
          </form>

          <aside className="space-y-6">
            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-lg font-bold">Dane kontaktowe</h2>
              <div className="mt-5 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-violet-100">
                    <Mail className="h-5 w-5 text-violet-700" />
                  </div>
                  <div>
                    <p className="font-semibold">Email</p>
                    <a href="mailto:kontakt@psiportal.pl" className="text-sm text-muted-foreground underline">
                      kontakt@psiportal.pl
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-violet-100">
                    <Phone className="h-5 w-5 text-violet-700" />
                  </div>
                  <div>
                    <p className="font-semibold">Telefon</p>
                    <p className="text-sm text-muted-foreground">+48 600 000 000</p>
                    <p className="text-xs text-muted-foreground">pn–pt, 9:00–17:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-violet-100">
                    <MessageCircle className="h-5 w-5 text-violet-700" />
                  </div>
                  <div>
                    <p className="font-semibold">Social media</p>
                    <p className="text-sm text-muted-foreground">
                      Facebook:{" "}
                      <a href={siteConfig.links.facebook} className="underline" target="_blank" rel="noopener noreferrer">
                        @psiportal
                      </a>
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Instagram:{" "}
                      <a href={siteConfig.links.instagram} className="underline" target="_blank" rel="noopener noreferrer">
                        @psiportal
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-lg border bg-card p-6">
              <h2 className="text-lg font-bold">Godziny pracy</h2>
              <div className="mt-4 space-y-2 text-sm">
                <p><span className="font-semibold">Poniedziałek–Piątek:</span> 9:00 – 17:00</p>
                <p><span className="font-semibold">Sobota:</span> 10:00 – 14:00</p>
                <p><span className="font-semibold">Niedziela:</span> nieczynne</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
