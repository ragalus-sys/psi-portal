# Deploy PSI PORTAL na Vercel (darmowy)

## Wymagania

- Konto na [vercel.com](https://vercel.com) (GitHub/Google/Email)
- Twoje repozytorium z kodem (GitHub, GitLab lub Bitbucket)
- Konto Supabase (już masz)

## 1. Przygotowanie repozytorium

```bash
# Inicjalizacja git (jeśli nie zrobione)
git init
git add .
git commit -m "Initial commit"

# Utwórz repozytorium na GitHub i push
gh repo create psi-portal --public --push
# lub przez UI: github.com/new
```

## 2. Deploy na Vercel

**Opcja A — przez GitHub (najprościej):**

1. Wejdź na [vercel.com/new](https://vercel.com/new)
2. Zaimportuj repozytorium `psi-portal`
3. Vercel automatycznie wykryje Next.js
4. W sekcji **Environment Variables** dodaj:

| Zmienna | Wartość |
|---------|---------|
| `NEXT_PUBLIC_SUPABASE_URL` | `https://kkwdsjjguhpamexnkvdn.supabase.co` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtrd2RzampndWhwYW1leG5rdmRuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0Mjk0MzYsImV4cCI6MjA5NjAwNTQzNn0.yQpBhvif54za3R560nR32yoyDRt1yaFuf3CF8ABs4SE` |
| `SUPABASE_SERVICE_ROLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtrd2RzampndWhwYW1leG5rdmRuIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc4MDQyOTQzNiwiZXhwIjoyMDk2MDA1NDM2fQ.06H9flAmv5cT1ymVstPAOrX6HJISalUHaM-QJeBhsO0` |
| `NEXT_PUBLIC_APP_URL` | `https://psi-portal.vercel.app` (lub Twoja domena) |

5. Kliknij **Deploy**

**Opcja B — przez Vercel CLI:**

```bash
npm i -g vercel
vercel login
vercel --prod
```

CLI poprosi o ustawienie zmiennych środowiskowych — wklej te same co w Opcji A.

## 3. Po deployu

Vercel wygeneruje URL: `https://psi-portal.vercel.app`

### Konfiguracja domeny (opcjonalnie)

W dashboardzie Vercel → Twój projekt → **Domains**:
- Dodaj własną domenę (np. `psiportal.pl`)
- Ustaw DNS: rekord CNAME na `cname.vercel-dns.com`

### Ustawienia Auth (Supabase)

Aby logowanie działało, skonfiguruj **Supabase Auth**:

1. Supabase Dashboard → **Authentication** → **Settings**
2. W **Site URL** wpisz: `https://psi-portal.vercel.app`
3. W **Redirect URLs** dodaj: `https://psi-portal.vercel.app/auth/callback`
4. Wyłącz **Confirm email** w sekcji `Email Auth` (jeśli nie chcesz potwierdzenia email)

### Aktualizacja URL w Supabase

Po zmianie domeny zaktualizuj też:
- `NEXT_PUBLIC_APP_URL` w zmiennych środowiskowych Vercel
- Site URL i Redirect URLs w Supabase Auth

## 4. Automatyczne deploje

Po podłączeniu GitHub, każdy push do `main` automatycznie uruchamia nowy deploy:

```bash
git add .
git commit -m "aktualizacja"
git push
```

Vercel sam zbuduje i opublikuje nową wersję (~1-2 minuty).

## 5. Darmowy limit Vercel

| Zasób | Limit |
|-------|-------|
| Przepustowość | 100 GB/mies. |
| Czas budowania | 6000 min/mies. |
| Funkcje serverless | 100 GB-godz. |
| Liczba projektów | ∞ |
| Domena .vercel.app | darmowa SSL |

## 6. Opcjonalne: własny OpenAI / Stripe / Resend

Jeśli chcesz używać AI Chatbota, płatności lub emaili — dodaj w Vercel → Settings → Environment Variables:
- `OPENAI_API_KEY`
- `STRIPE_SECRET_KEY`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `RESEND_API_KEY`

## 7. Gotowe

Po deployu wejdź na `https://psi-portal.vercel.app`:
- Strona główna, lista ogłoszeń, rasy, wydarzenia — działają
- Rejestracja/logowanie — zapisuje użytkowników w Supabase
- Dashboard, admin, API — wszystko online
