create extension if not exists "pgcrypto";

create table if not exists public.users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  name text not null,
  avatar text,
  role text not null default 'user',
  created_at timestamptz not null default now()
);

create table if not exists public.breeder_profiles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  name text not null,
  description text,
  country text not null default 'Polska',
  city text not null,
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.dogs (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.users(id) on delete cascade,
  breeder_id uuid references public.breeder_profiles(id) on delete set null,
  name text not null,
  kennel_name text,
  breed text not null,
  sex text not null check (sex in ('male', 'female')),
  birth_date date,
  country text default 'Polska',
  city text,
  pedigree_number text,
  kennel_organization text,
  color text,
  fci_group text,
  breeding_status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists public.dog_health (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  test_name text not null,
  result text not null,
  tested_at date,
  document_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.dog_titles (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  title text not null,
  event text,
  awarded_at date,
  created_at timestamptz not null default now()
);

create table if not exists public.dog_photos (
  id uuid primary key default gen_random_uuid(),
  dog_id uuid not null references public.dogs(id) on delete cascade,
  url text not null,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references public.users(id) on delete cascade,
  dog_id uuid references public.dogs(id) on delete set null,
  type text not null,
  title text not null,
  description text,
  price_cents integer,
  currency text not null default 'PLN',
  status text not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists public.mating_requests (
  id uuid primary key default gen_random_uuid(),
  sender_id uuid not null references public.users(id) on delete cascade,
  receiver_id uuid not null references public.users(id) on delete cascade,
  male_dog_id uuid references public.dogs(id) on delete set null,
  female_dog_id uuid references public.dogs(id) on delete set null,
  status text not null default 'pending',
  message text,
  created_at timestamptz not null default now()
);

create table if not exists public.ai_matches (
  id uuid primary key default gen_random_uuid(),
  male_dog_id uuid not null references public.dogs(id) on delete cascade,
  female_dog_id uuid not null references public.dogs(id) on delete cascade,
  score integer not null check (score between 0 and 100),
  risk_level text not null,
  rationale text,
  created_at timestamptz not null default now()
);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  user_a uuid not null references public.users(id) on delete cascade,
  user_b uuid not null references public.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references public.users(id) on delete cascade,
  body text not null,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  type text not null check (type in ('exhibition', 'competition', 'training', 'workshop', 'seminar', 'meeting', 'other')),
  description text not null,
  long_description text,
  start_date timestamptz not null,
  end_date timestamptz,
  location text not null,
  city text,
  address text,
  organizer text,
  website_url text,
  image_url text,
  status text not null default 'published' check (status in ('draft', 'published', 'cancelled', 'completed')),
  created_by uuid references public.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.users enable row level security;
alter table public.breeder_profiles enable row level security;
alter table public.dogs enable row level security;
alter table public.dog_health enable row level security;
alter table public.dog_titles enable row level security;
alter table public.dog_photos enable row level security;
alter table public.listings enable row level security;
alter table public.mating_requests enable row level security;
alter table public.ai_matches enable row level security;
alter table public.conversations enable row level security;
alter table public.messages enable row level security;
alter table public.events enable row level security;

create policy "Users can read their own profile"
  on public.users for select
  using (auth.uid() = id);

create policy "Users can create their own profile"
  on public.users for insert
  with check (auth.uid() = id);

create policy "Users can update their own profile"
  on public.users for update
  using (auth.uid() = id);

create policy "Public breeder profiles are readable"
  on public.breeder_profiles for select
  using (true);

create policy "Owners manage breeder profiles"
  on public.breeder_profiles for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Dogs are readable"
  on public.dogs for select
  using (true);

create policy "Owners manage dogs"
  on public.dogs for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Dog health is readable"
  on public.dog_health for select
  using (true);

create policy "Dog owners manage health"
  on public.dog_health for all
  using (
    exists (
      select 1 from public.dogs
      where dogs.id = dog_health.dog_id
      and dogs.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.dogs
      where dogs.id = dog_health.dog_id
      and dogs.owner_id = auth.uid()
    )
  );

create policy "Dog titles are readable"
  on public.dog_titles for select
  using (true);

create policy "Dog owners manage titles"
  on public.dog_titles for all
  using (
    exists (
      select 1 from public.dogs
      where dogs.id = dog_titles.dog_id
      and dogs.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.dogs
      where dogs.id = dog_titles.dog_id
      and dogs.owner_id = auth.uid()
    )
  );

create policy "Dog photos are readable"
  on public.dog_photos for select
  using (true);

create policy "Dog owners manage photos"
  on public.dog_photos for all
  using (
    exists (
      select 1 from public.dogs
      where dogs.id = dog_photos.dog_id
      and dogs.owner_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.dogs
      where dogs.id = dog_photos.dog_id
      and dogs.owner_id = auth.uid()
    )
  );

create policy "Listings are readable"
  on public.listings for select
  using (status in ('active', 'published') or auth.uid() = owner_id);

create policy "Owners manage listings"
  on public.listings for all
  using (auth.uid() = owner_id)
  with check (auth.uid() = owner_id);

create policy "Participants manage mating requests"
  on public.mating_requests for all
  using (auth.uid() in (sender_id, receiver_id))
  with check (auth.uid() in (sender_id, receiver_id));

create policy "AI matches are readable"
  on public.ai_matches for select
  using (true);

create policy "Conversation participants can read conversations"
  on public.conversations for select
  using (auth.uid() in (user_a, user_b));

create policy "Conversation participants can create conversations"
  on public.conversations for insert
  with check (auth.uid() in (user_a, user_b));

create policy "Conversation participants can read messages"
  on public.messages for select
  using (
    exists (
      select 1 from public.conversations
      where conversations.id = messages.conversation_id
      and auth.uid() in (conversations.user_a, conversations.user_b)
    )
  );

create policy "Conversation participants can send messages"
  on public.messages for insert
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.conversations
      where conversations.id = messages.conversation_id
      and auth.uid() in (conversations.user_a, conversations.user_b)
    )
  );

create policy "Published events are readable"
  on public.events for select
  using (status = 'published' or auth.uid() = created_by);

create policy "Event creators manage events"
  on public.events for all
  using (auth.uid() = created_by)
  with check (auth.uid() = created_by);

-- Missing tables for community, reviews, notifications, subscriptions

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.users(id) on delete cascade,
  content text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.likes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique(user_id, post_id)
);

create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  reviewer_id uuid not null references public.users(id) on delete cascade,
  target_id uuid not null,
  target_type text not null default 'kennel',
  rating integer not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now(),
  unique(reviewer_id, target_id, target_type)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  type text not null,
  title text not null,
  body text,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.subscriptions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  plan text not null default 'free',
  stripe_subscription_id text,
  status text not null default 'active',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.invoices (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  amount integer not null,
  currency text not null default 'PLN',
  stripe_invoice_id text,
  status text not null default 'paid',
  created_at timestamptz not null default now()
);

alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
alter table public.reviews enable row level security;
alter table public.notifications enable row level security;
alter table public.subscriptions enable row level security;
alter table public.invoices enable row level security;

create policy "Posts are readable"
  on public.posts for select using (true);

create policy "Authenticated users can create posts"
  on public.posts for insert with check (auth.uid() = author_id);

create policy "Authors can delete own posts"
  on public.posts for delete using (auth.uid() = author_id);

create policy "Comments are readable"
  on public.comments for select using (true);

create policy "Authenticated users can create comments"
  on public.comments for insert with check (auth.uid() = author_id);

create policy "Likes are readable"
  on public.likes for select using (true);

create policy "Authenticated users can like"
  on public.likes for insert with check (auth.uid() = user_id);

create policy "Users can unlike"
  on public.likes for delete using (auth.uid() = user_id);

create policy "Reviews are readable"
  on public.reviews for select using (true);

create policy "Authenticated users can create reviews"
  on public.reviews for insert with check (auth.uid() = reviewer_id);

create policy "Users see own notifications"
  on public.notifications for all using (auth.uid() = user_id);

create policy "Users see own subscriptions"
  on public.subscriptions for select using (auth.uid() = user_id);

create policy "Users see own invoices"
  on public.invoices for select using (auth.uid() = user_id);

create table if not exists public.user_notification_settings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade unique,
  new_messages boolean not null default true,
  mating_requests boolean not null default true,
  ai_matching_results boolean not null default true,
  document_verification boolean not null default true,
  premium_changes boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.user_notification_settings enable row level security;

create policy "Users manage own notification settings"
  on public.user_notification_settings for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create table if not exists public.favorites (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users(id) on delete cascade,
  target_id uuid not null,
  target_type text not null default 'dog',
  created_at timestamptz not null default now(),
  unique(user_id, target_id, target_type)
);

alter table public.favorites enable row level security;

create policy "Favorites are readable by owner"
  on public.favorites for select
  using (auth.uid() = user_id);

create policy "Users can manage own favorites"
  on public.favorites for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);
