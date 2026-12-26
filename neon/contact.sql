create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text check (char_length(name) <= 80),
  email text not null check (char_length(email) between 3 and 254),
  message text check (char_length(message) <= 1500)
);
