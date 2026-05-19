-- =============================================
-- EmPATH Community — Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- (Dashboard > SQL Editor > New query)
-- =============================================

-- 1. PROFILES (extends auth.users)
create table public.profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  full_name text not null,
  organization text,
  role text,
  membership_tier text check (membership_tier in ('individual', 'organization', 'health_system')),
  stripe_customer_id text,
  subscription_status text default 'pending' check (subscription_status in ('pending', 'active', 'canceled', 'past_due')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Users can read own profile" on public.profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.profiles
  for update using (auth.uid() = id);

create policy "Active members can see other profiles" on public.profiles
  for select using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

create policy "Service role can insert profiles" on public.profiles
  for insert with check (auth.uid() = id);

-- 2. Auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, organization, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce(new.raw_user_meta_data->>'organization', ''),
    coalesce(new.raw_user_meta_data->>'role', '')
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 3. POSTS (community board)
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  author_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  content text not null,
  category text not null check (category in (
    'Unit Design', 'Clinical Practice', 'Operations',
    'Staffing', 'Research', 'Vendor Reviews', 'General'
  )),
  likes_count int default 0,
  views_count int default 0,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.posts enable row level security;

create policy "Active members can read posts" on public.posts
  for select using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

create policy "Active members can create posts" on public.posts
  for insert with check (
    auth.uid() = author_id and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

create policy "Authors can update own posts" on public.posts
  for update using (auth.uid() = author_id);

create policy "Authors can delete own posts" on public.posts
  for delete using (auth.uid() = author_id);

-- 4. POST REPLIES
create table public.post_replies (
  id uuid default gen_random_uuid() primary key,
  post_id uuid references public.posts(id) on delete cascade not null,
  author_id uuid references public.profiles(id) on delete cascade not null,
  content text not null,
  created_at timestamptz default now()
);

alter table public.post_replies enable row level security;

create policy "Active members can read replies" on public.post_replies
  for select using (
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

create policy "Active members can create replies" on public.post_replies
  for insert with check (
    auth.uid() = author_id and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

create policy "Authors can delete own replies" on public.post_replies
  for delete using (auth.uid() = author_id);

-- 5. EVENTS
create table public.events (
  id uuid default gen_random_uuid() primary key,
  title text not null,
  description text,
  event_type text check (event_type in ('webinar', 'masterclass', 'workshop', 'summit')),
  event_date timestamptz not null,
  duration_minutes int default 60,
  location text default 'Virtual (Zoom)',
  zoom_link text,
  recording_url text,
  cme_credits decimal(3,1) default 0,
  is_published boolean default true,
  created_at timestamptz default now()
);

alter table public.events enable row level security;

create policy "Active members can read events" on public.events
  for select using (
    is_published = true and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

-- 6. EVENT RSVPs
create table public.event_rsvps (
  id uuid default gen_random_uuid() primary key,
  event_id uuid references public.events(id) on delete cascade not null,
  user_id uuid references public.profiles(id) on delete cascade not null,
  status text default 'registered' check (status in ('registered', 'attended', 'canceled')),
  created_at timestamptz default now(),
  unique(event_id, user_id)
);

alter table public.event_rsvps enable row level security;

create policy "Users can read own RSVPs" on public.event_rsvps
  for select using (auth.uid() = user_id);

create policy "Users can insert own RSVPs" on public.event_rsvps
  for insert with check (
    auth.uid() = user_id and
    exists (
      select 1 from public.profiles
      where id = auth.uid() and subscription_status = 'active'
    )
  );

create policy "Users can update own RSVPs" on public.event_rsvps
  for update using (auth.uid() = user_id);

-- 7. CME CREDITS
create table public.cme_credits (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  event_id uuid references public.events(id) on delete set null,
  credit_type text check (credit_type in ('CME', 'CE', 'CNE', 'CEU')),
  credits decimal(3,1) not null,
  description text,
  earned_date date default current_date,
  certificate_url text,
  created_at timestamptz default now()
);

alter table public.cme_credits enable row level security;

create policy "Users can read own credits" on public.cme_credits
  for select using (auth.uid() = user_id);

-- 8. View: posts with author info and reply counts
create or replace view public.posts_with_details as
select
  p.*,
  pr.full_name as author_name,
  pr.organization as author_organization,
  pr.membership_tier as author_tier,
  (select count(*) from public.post_replies r where r.post_id = p.id) as reply_count
from public.posts p
join public.profiles pr on pr.id = p.author_id
order by p.created_at desc;

-- 9. Function to increment post views
create or replace function public.increment_views(post_uuid uuid)
returns void as $$
begin
  update public.posts set views_count = views_count + 1 where id = post_uuid;
end;
$$ language plpgsql security definer;
