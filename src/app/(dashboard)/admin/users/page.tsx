import { Search, UserCheck } from "lucide-react";
import { Input } from "@/components/ui/input";
import { adminUsers } from "@/lib/demo-data";

export const metadata = {
  title: "Admin Użytkownicy",
};

export default function AdminUsersPage() {
  return (
    <main className="min-h-0 flex-1 overflow-y-auto">
      <section className="px-6 py-10 lg:px-8">
        <p className="text-sm font-medium text-primary">Admin</p>
        <h1 className="mt-3 text-4xl font-bold">Użytkownicy</h1>
        <div className="mt-6 flex max-w-xl items-center gap-2 rounded-lg border bg-card p-2">
          <Search className="ml-2 h-4 w-4 text-muted-foreground" />
          <Input className="border-0 focus-visible:ring-0" placeholder="Szukaj po imieniu, emailu lub planie" />
        </div>
        <div className="mt-6 overflow-hidden rounded-lg border bg-card">
          {adminUsers.map((user) => (
            <article key={user.id} className="grid gap-4 border-b p-5 last:border-b-0 md:grid-cols-[1fr_auto]">
              <div className="flex gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/10">
                  <UserCheck className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h2 className="font-semibold">{user.name}</h2>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-2 md:justify-end">
                <span className="rounded-md bg-secondary px-2 py-1 text-sm">{user.plan}</span>
                <span className="rounded-md bg-primary/10 px-2 py-1 text-sm font-medium text-primary">
                  {user.status}
                </span>
                <span className="text-sm text-muted-foreground">
                  {user.dogs} psów / {user.listings} ogłoszeń
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}