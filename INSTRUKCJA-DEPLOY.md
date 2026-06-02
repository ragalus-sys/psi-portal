# PSI PORTAL — Instrukcja uruchomienia na serwerze

## Wymagania

- **Node.js** 18+ (zalecane 20 LTS)
- **npm** 9+
- **PostgreSQL** 15+ (jeśli używasz Supabase — konto na [supabase.com](https://supabase.com))
- Opcjonalnie: klucze API do Stripe, OpenAI, Resend

## 1. Przygotowanie plików na serwerze

```
your-server/
├── src/
├── public/
├── supabase/
├── package.json
├── next.config.ts
├── tsconfig.json
├── .env.local        # <-- utwórz z .env.local.example
└── ...
```

Skopiuj cały projekt na serwer (np. przez `rsync`, `scp` lub deploy z repozytorium GIT).

## 2. Instalacja zależności

```bash
cd /ścieżka/do/projektu
npm install
```

## 3. Konfiguracja zmiennych środowiskowych

Utwórz plik `.env.local` na podstawie `.env.local.example`:

```bash
cp .env.local.example .env.local
```

Wypełnij wszystkie zmienne:

| Zmienna | Opis | Wymagane |
|---------|------|----------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL projektu Supabase | Tak |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key z Supabase | Tak |
| `SUPABASE_SERVICE_ROLE_KEY` | Service role key (do admin ops) | Opcjonalnie |
| `STRIPE_SECRET_KEY` | Sekretny klucz Stripe | Opcjonalnie |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Publikowalny klucz Stripe | Opcjonalnie |
| `STRIPE_WEBHOOK_SECRET` | Secret webhooka Stripe | Opcjonalnie |
| `OPENAI_API_KEY` | Klucz API OpenAI | Opcjonalnie |
| `RESEND_API_KEY` | Klucz API Resend (emaile) | Opcjonalnie |
| `NEXT_PUBLIC_APP_URL` | Docelowy URL (np. https://psiportal.pl) | Tak |

## 4. Konfiguracja bazy danych (Supabase)

### Opcja A: Supabase Cloud

1. Załóż konto na [supabase.com](https://supabase.com) i utwórz nowy projekt
2. W SQL Editor projektu wklej i uruchom zawartość `supabase/schema.sql`
3. (Opcjonalnie) Uruchom `supabase/seed.sql` aby wypełnić bazę danymi testowymi
4. Skopiuj `Project URL` i `anon public key` do `.env.local`

### Opcja B: Własny PostgreSQL + Supabase CLI

```bash
# Zainstaluj Supabase CLI
npm install -g supabase

# Zaloguj
supabase login

# Link projektu
supabase link --project-ref <twój-projekt>

# Push schema
supabase db push
```

## 5. Budowa aplikacji

```bash
npm run build
```

Oczekiwany rezultat: **~418 stron, 0 błędów**.

## 6. Uruchomienie

### Produkcja (port 3000):

```bash
npm start
```

### Z menedżerem procesów (PM2):

```bash
npm install -g pm2
pm2 start npm --name "psi-portal" -- start
pm2 save
pm2 startup
```

### Development:

```bash
npm run dev          # Turbopack (szybszy)
npm run dev:webpack  # Webpack (stabilniejszy na Windows)
```

## 7. Reverse proxy (Nginx)

Przykładowa konfiguracja Nginx dla `https://psiportal.pl`:

```nginx
server {
    listen 80;
    server_name psiportal.pl;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl;
    server_name psiportal.pl;

    ssl_certificate /etc/letsencrypt/live/psiportal.pl/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/psiportal.pl/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    # Ochrona przed DDoS — limit zapytań
    limit_req zone=api burst=20 nodelay;
}
```

Dla **Stripe webhook**: upewnij się, że endpoint `/api/stripe/webhook` jest dostępny publicznie.

## 8. Ustawienie NEXT_PUBLIC_APP_URL

Przed uruchomieniem produkcji ustaw:

```env
NEXT_PUBLIC_APP_URL=https://psiportal.pl
```

To jest niezbędne dla:
- Prawidłowego działania metadanych (Open Graph, Twitter Cards)
- Linków w emailach (reset hasła)
- Canonical URL dla SEO
- Stripe Checkout (redirect_uri)

## 9. Weryfikacja działania

Po uruchomieniu sprawdź:

```bash
# Strona główna
curl -s -o /dev/null -w "%{http_code}" https://psiportal.pl/
# Powinno zwrócić: 200

# Lista ras
curl -s -o /dev/null -w "%{http_code}" https://psiportal.pl/breeds
# Powinno zwrócić: 200

# API (tryb demo — 401, z Supabase — 200/401)
curl -s https://psiportal.pl/api/profile
```

## 10. Dodatkowe uwagi

- **Tryb demo**: jeśli Supabase nie jest skonfigurowane (`placeholder` w URL/kluczach), aplikacja działa w trybie demo — serwuje dane z `demo-data.ts`. Wszystkie strony ładują się poprawnie, ale logowanie i zapis danych nie działają.
- **OpenAI**: AI Chatbot i AI Pedigree Analysis wymagają prawdziwego `OPENAI_API_KEY`. Bez niego zwracają odpowiedź offline.
- **Stripe**: Płatności działają tylko przy skonfigurowanym Stripe (klucze + webhook).
- **Resend**: Wysyłka emaili działa tylko z prawdziwym `RESEND_API_KEY`. Bez niego emaile są logowane do konsoli.
- **Turbopack na Windows**: Na niektórych konfiguracjach Windows Turbopack może mieć problem z przetwarzaniem PostCSS. Użyj `npm run dev:webpack` jako alternatywy.
