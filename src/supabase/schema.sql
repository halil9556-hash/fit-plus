-- 1. Kişisel Besin Defteri Tablosu
create table if not exists public.daily_journals (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  date text not null,
  meals jsonb default '[]'::jsonb not null,
  daily_notes text default '' not null,
  updated_at timestamp with time zone default now(),
  unique(user_id, date)
);

-- 2. Topluluk / Forum Gönderileri Tablosu (6. gün için hazır)
create table if not exists public.forum_posts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade not null,
  author_name text not null,
  category text not null,
  title text not null,
  content text not null,
  likes integer default 0,
  created_at timestamp with time zone default now()
);

-- 3. Forum Yorumları Tablosu
create table if not exists public.forum_comments (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references public.forum_posts(id) on delete cascade not null,
  user_id uuid references auth.users(id) on delete cascade not null,
  author_name text not null,
  content text not null,
  created_at timestamp with time zone default now()
);

-- Güvenlik (Row Level Security)
alter table public.daily_journals enable row level security;
alter table public.forum_posts enable row level security;
alter table public.forum_comments enable row level security;

-- Kullanıcı sadece kendi besin defterini okuyup düzenleyebilir
create policy "Users manage own journals"
  on public.daily_journals for all
  using (auth.uid() = user_id);

-- Forum gönderilerini herkes okuyabilir, giriş yapanlar ekleyebilir
create policy "Anyone can read forum posts"
  on public.forum_posts for select using (true);

create policy "Authenticated users can create posts"
  on public.forum_posts for insert
  with check (auth.uid() = user_id);

-- Yorumları herkes okuyabilir, giriş yapanlar ekleyebilir
create policy "Anyone can read comments"
  on public.forum_comments for select using (true);

create policy "Authenticated users can create comments"
  on public.forum_comments for insert
  with check (auth.uid() = user_id);