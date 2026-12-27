-- ALO — Supabase schema
-- Run this whole file in Supabase Dashboard → SQL Editor → New query → Run.

-- ============ PROFILES ============
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null,
  display_name text,
  bio text,
  avatar_url text,
  country text,
  points int not null default 0,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

-- auto-create profile on sign up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'username', 'user_' || substr(new.id::text, 1, 8)),
    coalesce(new.raw_user_meta_data->>'display_name', new.raw_user_meta_data->>'username')
  );
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- ============ CATEGORIES ============
create table if not exists public.categories (
  slug text primary key,
  name text not null,
  description text,
  emoji text,
  sort int default 0
);

insert into public.categories (slug, name, description, emoji, sort) values
  ('folktales',  'Folktales',        'Stories passed down by the fireside',          '🔥', 1),
  ('animals',    'Animal Tales',     'Tortoise, Anansi, Hare and friends',           '🐢', 2),
  ('legends',    'Legends',          'Heroes, queens, warriors and founders',         '👑', 3),
  ('fables',     'Fables',           'Short tales with a lesson',                     '🦉', 4),
  ('history',    'History & Wars',   'Kingdoms, empires, battles and resistance',     '⚔️', 5),
  ('politics',   'Politics',         'Leaders, independence and governance',          '🏛️', 6),
  ('myths',      'Myths & Deities',  'Gods, spirits and creation stories',            '✨', 7),
  ('culture',    'Culture',          'Festivals, food, dress, music and customs',     '🥁', 8)
on conflict (slug) do nothing;

-- ============ STORIES ============
create table if not exists public.stories (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null,
  title text not null,
  summary text,
  body text not null,
  category text not null references public.categories(slug),
  culture text,            -- e.g. Yoruba, Akan, Zulu
  country text,            -- e.g. Nigeria
  language text default 'English',
  moral text,
  cover_url text,
  source text,             -- 'original', 'oral - told by grandmother', 'public domain - Dayrell 1910'
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  is_premium boolean not null default false,
  read_count int not null default 0,
  like_count int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists stories_category_idx on public.stories(category, status);
create index if not exists stories_search_idx on public.stories
  using gin (to_tsvector('english', title || ' ' || coalesce(summary,'') || ' ' || coalesce(culture,'')));

-- ============ PROVERBS ============
create table if not exists public.proverbs (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null,
  text text not null,              -- English rendering
  original_text text,              -- in original language
  language text,
  culture text,
  country text,
  meaning text,
  status text not null default 'pending' check (status in ('pending','published','rejected')),
  like_count int not null default 0,
  created_at timestamptz not null default now()
);

-- ============ BLOG POSTS (under profiles) ============
create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  body text not null,
  created_at timestamptz not null default now()
);

-- ============ ENGAGEMENT ============
create table if not exists public.likes (
  user_id uuid references public.profiles(id) on delete cascade,
  story_id uuid references public.stories(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, story_id)
);

create table if not exists public.reads (
  user_id uuid references public.profiles(id) on delete cascade,
  story_id uuid references public.stories(id) on delete cascade,
  created_at timestamptz default now(),
  primary key (user_id, story_id)   -- one counted read per user per story
);

-- ============ BADGES ============
create table if not exists public.badges (
  slug text primary key,
  name text not null,
  description text,
  icon text,
  kind text not null check (kind in ('stories','proverbs','reads','likes_received')),
  threshold int not null
);

insert into public.badges (slug, name, description, icon, kind, threshold) values
  ('first-tale',   'First Tale',      'Published your first story',          '📖', 'stories', 1),
  ('griot',        'Griot',           'Published 10 stories',                '🪘', 'stories', 10),
  ('elder',        'Elder',           'Published 50 stories',                '🧓🏾', 'stories', 50),
  ('wise-tongue',  'Wise Tongue',     'Shared 10 proverbs',                  '🗣️', 'proverbs', 10),
  ('listener',     'Fireside Listener','Read 25 stories',                    '🔥', 'reads', 25),
  ('scholar',      'Scholar',         'Read 100 stories',                    '📚', 'reads', 100),
  ('beloved',      'Beloved',         'Your stories received 100 likes',     '❤️', 'likes_received', 100)
on conflict (slug) do nothing;

create table if not exists public.user_badges (
  user_id uuid references public.profiles(id) on delete cascade,
  badge_slug text references public.badges(slug) on delete cascade,
  awarded_at timestamptz default now(),
  primary key (user_id, badge_slug)
);

-- ============ EARNINGS ============
-- Ledger. amount in kobo (or cents). Payouts handled later via Paystack/Flutterwave transfers.
create table if not exists public.earnings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  amount int not null,
  currency text not null default 'NGN',
  source text not null,          -- 'reads', 'tip', 'premium', 'bonus'
  story_id uuid references public.stories(id) on delete set null,
  status text not null default 'pending' check (status in ('pending','available','paid')),
  created_at timestamptz default now()
);

-- ============ LOGIC ============
create or replace function public.check_badges(uid uuid)
returns void language plpgsql security definer set search_path = public as $$
declare
  n_stories int; n_proverbs int; n_reads int; n_likes int;
begin
  select count(*) into n_stories  from stories  where author_id = uid and status = 'published';
  select count(*) into n_proverbs from proverbs where author_id = uid and status = 'published';
  select count(*) into n_reads    from reads    where user_id = uid;
  select coalesce(sum(like_count),0) into n_likes from stories where author_id = uid;

  insert into user_badges (user_id, badge_slug)
  select uid, b.slug from badges b
  where (b.kind = 'stories' and n_stories >= b.threshold)
     or (b.kind = 'proverbs' and n_proverbs >= b.threshold)
     or (b.kind = 'reads' and n_reads >= b.threshold)
     or (b.kind = 'likes_received' and n_likes >= b.threshold)
  on conflict do nothing;
end $$;

-- record a read: counts once per user, gives author points + earnings
create or replace function public.record_read(sid uuid)
returns void language plpgsql security definer set search_path = public as $$
declare author uuid;
begin
  insert into reads (user_id, story_id) values (auth.uid(), sid) on conflict do nothing;
  if found then
    update stories set read_count = read_count + 1 where id = sid returning author_id into author;
    if author is not null and author <> auth.uid() then
      update profiles set points = points + 1 where id = author;
      insert into earnings (user_id, amount, source, story_id) values (author, 500, 'reads', sid); -- ₦5 per unique read (adjust)
    end if;
    perform check_badges(auth.uid());
  end if;
end $$;

create or replace function public.toggle_like(sid uuid)
returns boolean language plpgsql security definer set search_path = public as $$
declare liked boolean; author uuid;
begin
  delete from likes where user_id = auth.uid() and story_id = sid;
  if found then
    update stories set like_count = like_count - 1 where id = sid;
    return false;
  end if;
  insert into likes (user_id, story_id) values (auth.uid(), sid);
  update stories set like_count = like_count + 1 where id = sid returning author_id into author;
  if author is not null then perform check_badges(author); end if;
  return true;
end $$;

-- when admin publishes a story/proverb: award points + badges
create or replace function public.on_content_published()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if new.status = 'published' and old.status is distinct from 'published' and new.author_id is not null then
    update profiles set points = points + 10 where id = new.author_id;
    perform check_badges(new.author_id);
  end if;
  return new;
end $$;

drop trigger if exists stories_published on public.stories;
create trigger stories_published after update on public.stories
  for each row execute function public.on_content_published();
drop trigger if exists proverbs_published on public.proverbs;
create trigger proverbs_published after update on public.proverbs
  for each row execute function public.on_content_published();

-- ============ ROW LEVEL SECURITY ============
alter table public.profiles    enable row level security;
alter table public.categories  enable row level security;
alter table public.stories     enable row level security;
alter table public.proverbs    enable row level security;
alter table public.posts       enable row level security;
alter table public.likes       enable row level security;
alter table public.reads       enable row level security;
alter table public.badges      enable row level security;
alter table public.user_badges enable row level security;
alter table public.earnings    enable row level security;

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select coalesce((select is_admin from profiles where id = auth.uid()), false)
$$;

-- public reads
create policy "profiles readable"    on public.profiles    for select using (true);
create policy "categories readable"  on public.categories  for select using (true);
create policy "badges readable"      on public.badges      for select using (true);
create policy "user_badges readable" on public.user_badges for select using (true);
create policy "posts readable"       on public.posts       for select using (true);

create policy "profiles self update" on public.profiles for update using (auth.uid() = id)
  with check (auth.uid() = id and is_admin = (select is_admin from profiles where id = auth.uid()));

-- stories: published visible to all; authors see their own; admins see all
create policy "stories read" on public.stories for select
  using (status = 'published' or author_id = auth.uid() or public.is_admin());
create policy "stories insert" on public.stories for insert
  with check (author_id = auth.uid() and status = 'pending');
create policy "stories author edit pending" on public.stories for update
  using (author_id = auth.uid() and status = 'pending') with check (status = 'pending');
create policy "stories admin" on public.stories for update using (public.is_admin());
create policy "stories delete" on public.stories for delete using (author_id = auth.uid() or public.is_admin());

create policy "proverbs read" on public.proverbs for select
  using (status = 'published' or author_id = auth.uid() or public.is_admin());
create policy "proverbs insert" on public.proverbs for insert
  with check (author_id = auth.uid() and status = 'pending');
create policy "proverbs admin" on public.proverbs for update using (public.is_admin());
create policy "proverbs delete" on public.proverbs for delete using (author_id = auth.uid() or public.is_admin());

create policy "posts insert" on public.posts for insert with check (author_id = auth.uid());
create policy "posts update" on public.posts for update using (author_id = auth.uid());
create policy "posts delete" on public.posts for delete using (author_id = auth.uid());

create policy "likes own" on public.likes for select using (user_id = auth.uid());
create policy "reads own" on public.reads for select using (user_id = auth.uid());
create policy "earnings own" on public.earnings for select using (user_id = auth.uid());

-- ============ STORAGE (cover images) ============
insert into storage.buckets (id, name, public) values ('covers', 'covers', true)
on conflict (id) do nothing;
create policy "covers public read" on storage.objects for select using (bucket_id = 'covers');
create policy "covers auth upload" on storage.objects for insert
  with check (bucket_id = 'covers' and auth.role() = 'authenticated'
              and (storage.foldername(name))[1] = auth.uid()::text);
