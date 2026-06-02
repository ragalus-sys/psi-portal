-- Seed data dla PSI PORTAL (środowisko deweloperskie)
-- Uruchom w Supabase SQL Editor po założeniu konta i skonfigurowaniu Auth

-- Przykładowy użytkownik (najpierw utwórz konto przez Auth UI, a potem uruchom to)
-- Zastąp ID poniżej ID swojego użytkownika z auth.users

-- Profile hodowli
insert into public.breeder_profiles (user_id, name, description, country, city, verified) values
  ('USER_ID_HERE', 'Golden Star FCI', 'Profesjonalna hodowla golden retrieverów z 15-letnim doświadczeniem. Wszystkie psy przebadane HD/ED, PRA clear.', 'Polska', 'Warszawa', true),
  ('USER_ID_HERE', 'Amber Field', 'Hodowla labrador retrieverów, członek ZKwP. Specjalizujemy się w linii użytkowej.', 'Polska', 'Poznań', true),
  ('USER_ID_HERE', 'Wilczy Parów', 'Hodowla owczarków niemieckich linii użytkowej. Psy z certyfikatami ZKwP i IPO.', 'Polska', 'Wrocław', true);

-- Profile psów
insert into public.dogs (id, owner_id, name, breed, sex, birth_date, city, pedigree_number, fci_group, breeding_status) values
  ('d1-rex', 'USER_ID_HERE', 'Rex Golden Star', 'Golden retriever', 'male', '2022-03-15', 'Warszawa', 'ZKwP/GR/1234/22', '8', 'available'),
  ('d2-luna', 'USER_ID_HERE', 'Luna Amber Field', 'Labrador retriever', 'female', '2023-01-20', 'Poznań', 'ZKwP/LR/5678/23', '8', 'available'),
  ('d3-arno', 'USER_ID_HERE', 'Arno von Baltic', 'Owczarek niemiecki', 'male', '2021-06-10', 'Gdańsk', 'ZKwP/ON/9012/21', '1', 'available'),
  ('d4-bella', 'USER_ID_HERE', 'Bella Golden Rose', 'Golden retriever', 'female', '2022-09-05', 'Warszawa', 'ZKwP/GR/3456/22', '8', 'planned_litter'),
  ('d5-mira', 'USER_ID_HERE', 'Mira North Light', 'Border collie', 'female', '2023-04-18', 'Kraków', 'ZKwP/BC/7890/23', '1', 'verification'),
  ('d6-hera', 'USER_ID_HERE', 'Hera Working Line', 'Owczarek niemiecki', 'female', '2022-11-30', 'Wrocław', 'ZKwP/ON/1230/22', '1', 'available'),
  ('d7-nero', 'USER_ID_HERE', 'Nero z Wilczego Parowu', 'Owczarek belgijski', 'male', '2021-08-22', 'Wrocław', 'ZKwP/OB/5670/21', '1', 'available'),
  ('d8-snow', 'USER_ID_HERE', 'Snow White Arctic', 'Siberian husky', 'female', '2022-12-12', 'Gdańsk', 'ZKwP/SH/9012/22', '5', 'available');

-- Badania zdrowotne
insert into public.dog_health (dog_id, test_name, result, tested_at) values
  ('d1-rex', 'HD', 'A', '2023-06-01'),
  ('d1-rex', 'ED', '0/0', '2023-06-01'),
  ('d1-rex', 'PRA', 'clear', '2023-06-01'),
  ('d2-luna', 'HD', 'A', '2024-01-15'),
  ('d2-luna', 'ED', '0/0', '2024-01-15'),
  ('d2-luna', 'EIC', 'clear', '2024-01-15'),
  ('d3-arno', 'HD', 'B', '2023-03-10'),
  ('d3-arno', 'DM', 'clear', '2023-03-10'),
  ('d4-bella', 'HD', 'A', '2023-08-20'),
  ('d4-bella', 'ED', '0/0', '2023-08-20'),
  ('d4-bella', 'PRA', 'clear', '2023-08-20'),
  ('d5-mira', 'HD', 'A', '2024-02-10'),
  ('d5-mira', 'CEA', 'clear', '2024-02-10'),
  ('d6-hera', 'HD', 'A', '2023-05-15'),
  ('d6-hera', 'ED', '0/0', '2023-05-15'),
  ('d7-nero', 'HD', 'A', '2023-04-01'),
  ('d7-nero', 'ED', '0/0', '2023-04-01'),
  ('d8-snow', 'HD', 'A', '2024-01-05'),
  ('d8-snow', 'ED', '0/0', '2024-01-05');

-- Tytuły wystawowe
insert into public.dog_titles (dog_id, title, event, awarded_at) values
  ('d1-rex', 'Ch. PL', 'Wystawa Warszawa 2024', '2024-05-15'),
  ('d1-rex', 'CACIB', 'Międzynarodowa Wystawa Psów Rasowych', '2024-09-20'),
  ('d3-arno', 'Ch. PL', 'Wystawa Gdańsk 2023', '2023-10-10'),
  ('d3-arno', 'IPO 1', 'Zawody Psów Użytkowych', '2023-11-05'),
  ('d7-nero', 'Ch. PL', 'Wystawa Wrocław 2024', '2024-03-22');

-- Ogłoszenia
insert into public.listings (owner_id, dog_id, type, title, description, price_cents, status) values
  ('USER_ID_HERE', 'd1-rex', 'stud', 'Rex Golden Star dostępny do krycia', 'Reproduktor z pełnymi badaniami HD A, ED 0/0, PRA clear. Wspaniały temperament i doskonałe pochodzenie.', 250000, 'published'),
  ('USER_ID_HERE', 'd2-luna', 'litter', 'Planowany miot Amber Field', 'Planowany miot po Luna Amber Field. Rodowód ZKwP, badania HD A, ED 0/0.', null, 'published'),
  ('USER_ID_HERE', 'd3-arno', 'stud', 'Arno von Baltic - linia użytkowa', 'Owczarek niemiecki linii użytkowej, HD B, DM clear. Właściciel reproduktora.', 180000, 'published'),
  ('USER_ID_HERE', 'd4-bella', 'puppy', 'Szczenięta golden retriever po Bella i Rex', 'Szczenięta z planowanego miotu. Rodowód ZKwP, badania HD/ED rodziców.', 450000, 'active'),
  ('USER_ID_HERE', 'd5-mira', 'stud', 'Mira North Light - suka hodowlana', 'Border collie z linii North Light. Doskonały pies sportowy i hodowlany.', 200000, 'active'),
  ('USER_ID_HERE', 'd6-hera', 'litter', 'Planowany miot po Arno i Hera', 'Miot z linii użytkowej. Rodzice z pełnymi badaniami i osiągnięciami.', null, 'active');

-- Posty społeczności
insert into public.posts (author_id, content) values
  ('USER_ID_HERE', 'Właśnie wróciliśmy z wystawy w Warszawie! Rex zdobył CACIB i tytuł Zwycięzcy Grupy 8. 🏆'),
  ('USER_ID_HERE', 'Szukamy reproduktora dla Luni z Amber Field. Kto ma sprawdzonego golden retrievera z pełnymi badaniami HD/ED?'),
  ('USER_ID_HERE', 'Polecacie jakieś warsztaty z zakresu genetyki hodowlanej? Chciałbym pogłębić wiedzę o doborze par.');

-- Wydarzenia
insert into public.events (title, slug, type, description, start_date, end_date, location, city, organizer, status) values
  ('Międzynarodowa Wystawa Psów Rasowych', 'cacib-warszawa-2026', 'exhibition', 'Międzynarodowa wystawa psów rasowych z prawem do CACIB.', '2026-06-15 09:00:00+02', '2026-06-16 18:00:00+02', 'Ptak Warsaw Expo', 'Warszawa', 'Związek Kynologiczny w Polsce', 'published'),
  ('Zawody Posłuszeństwa', 'zawody-posluszenstwa-wroclaw-2026', 'competition', 'Zawody psów w posłuszeństwie sportowym.', '2026-07-20 10:00:00+02', '2026-07-20 16:00:00+02', 'Hala Sportowa Wrocław', 'Wrocław', 'OKOP Wrocław', 'published'),
  ('Warsztaty Genetyki Hodowlanej', 'warsztaty-genetyka-2026', 'workshop', 'Praktyczne warsztaty z genetyki hodowlanej dla hodowców psów rasowych.', '2026-08-10 10:00:00+02', '2026-08-10 15:00:00+02', 'Centrum Konferencyjne', 'Kraków', 'PSI PORTAL', 'published');

-- Wiadomości (przykładowa konwersacja)
insert into public.conversations (user_a, user_b) values
  ('USER_ID_HERE', 'USER_ID_HERE');

insert into public.messages (conversation_id, sender_id, body) values
  ((select id from public.conversations limit 1), 'USER_ID_HERE', 'Dzień dobry, jestem zainteresowany kryciem z Rexem.'),
  ((select id from public.conversations limit 1), 'USER_ID_HERE', 'Witam! Oczywiście, zapraszam do kontaktu. Rex ma pełne badania.');
