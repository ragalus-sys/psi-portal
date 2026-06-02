import Link from "next/link";
import { ArrowLeft, Dog, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PublicHeader } from "@/components/public-header";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-background">
      <PublicHeader />
      <section className="flex flex-1 items-center justify-center px-6 py-24">
        <div className="mx-auto max-w-lg text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-violet-100">
            <Dog className="h-10 w-10 text-violet-700" />
          </div>
          <h1 className="mt-8 text-7xl font-black">404</h1>
          <p className="mt-2 text-xl font-semibold text-zinc-700">
            Strona nie znaleziona
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            Nie ma takiej strony w portalu. Sprawdź, czy adres jest poprawny,
            albo skorzystaj z wyszukiwarki ras lub ogłoszeń.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4" />
                Strona główna
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/breeds">
                <Search className="h-4 w-4" />
                Spis ras psów
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/listings">
                <Search className="h-4 w-4" />
                Ogłoszenia
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
