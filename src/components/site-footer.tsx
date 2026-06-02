import Link from "next/link";
import { Dog } from "lucide-react";

const footerSections = [
  {
    title: "Portal",
    links: [
      { label: "Ogłoszenia", href: "/listings" },
      { label: "Rasy psów", href: "/breeds" },
      { label: "Hodowle", href: "/kennels" },
      { label: "AI Matching", href: "/matching" },
      { label: "Cennik", href: "/pricing" },
    ],
  },
  {
    title: "Dla hodowcy",
    links: [
      { label: "Rejestracja", href: "/auth/register" },
      { label: "Logowanie", href: "/auth/login" },
      { label: "Dashboard", href: "/dashboard" },
      { label: "Moje psy", href: "/dashboard/dogs" },
      { label: "Ogłoszenia", href: "/dashboard/listings" },
    ],
  },
  {
    title: "Informacje",
    links: [
      { label: "Regulamin", href: "/regulamin" },
      { label: "Polityka prywatności", href: "/polityka-prywatnosci" },
      { label: "Kontakt", href: "/kontakt" },
      { label: "Pomoc", href: "/pomoc" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t bg-zinc-950">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-12 md:grid-cols-[1.3fr_1fr_1fr_1fr] lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-2 font-heading text-lg font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
              <Dog className="h-5 w-5" />
            </span>
            PSI PORTAL
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-zinc-400">
            Platforma dla hodowców i właścicieli psów rasowych. Profile,
            ogłoszenia, AI matching i komunikacja w jednym miejscu.
          </p>
        </div>
        {footerSections.map((section) => (
          <div key={section.title}>
            <h3 className="font-semibold text-white">{section.title}</h3>
            <ul className="mt-4 grid gap-3">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-zinc-800">
        <div className="mx-auto max-w-7xl px-6 py-4 text-center text-xs text-zinc-500 lg:px-8">
          &copy; {new Date().getFullYear()} PSI PORTAL. Wszelkie prawa zastrzeżone.
        </div>
      </div>
    </footer>
  );
}
