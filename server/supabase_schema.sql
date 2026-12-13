-- Pulse marketplace schema for Supabase (Postgres)

-- 1. Profiles (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('customer', 'technician')),
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "profiles are readable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

create policy "users can update their own profile"
  on public.profiles for update
  to authenticated
  using (auth.uid() = id);

-- 2. Requests (customer posts a problem)
create table if not exists public.requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text,
  category text,
  urgency text,
  budget numeric,
  image_url text,
  status text not null default 'open'
    check (status in ('open', 'quoted', 'accepted', 'completed', 'cancelled')),
  assigned_tech_id uuid references public.profiles(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.requests enable row level security;

create policy "authenticated users can read requests"
  on public.requests for select
  to authenticated
  using (true);

create policy "customers can insert their own requests"
  on public.requests for insert
  to authenticated
  with check (auth.uid() = customer_id);

create policy "customer or assigned tech can update request"
  on public.requests for update
  to authenticated
  using (auth.uid() = customer_id or auth.uid() = assigned_tech_id);

-- 3. Quotes (technician offers on a request)
create table if not exists public.quotes (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests(id) on delete cascade,
  tech_id uuid not null references public.profiles(id) on delete cascade,
  amount numeric not null,
  message text,
  status text not null default 'pending'
    check (status in ('pending', 'accepted', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.quotes enable row level security;

create policy "participants can read quotes"
  on public.quotes for select
  to authenticated
  using (
    exists (
      select 1 from public.requests r
      where r.id = request_id
        and (r.customer_id = auth.uid() or tech_id = auth.uid())
    )
  );

create policy "technicians can insert quotes"
  on public.quotes for insert
  to authenticated
  with check (auth.uid() = tech_id);

create policy "participants can update quotes"
  on public.quotes for update
  to authenticated
  using (
    exists (
      select 1 from public.requests r
      where r.id = request_id
        and (r.customer_id = auth.uid() or tech_id = auth.uid())
    )
  );

-- 4. Messages (chat per request)
create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests(id) on delete cascade,
  sender_id uuid not null references public.profiles(id) on delete cascade,
  sender_role text,
  text text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.messages enable row level security;

create policy "participants can read messages"
  on public.messages for select
  to authenticated
  using (
    exists (
      select 1 from public.requests r
      where r.id = request_id
        and (r.customer_id = auth.uid() or r.assigned_tech_id = auth.uid())
    )
  );

create policy "participants can insert messages"
  on public.messages for insert
  to authenticated
  with check (
    auth.uid() = sender_id
    and exists (
      select 1 from public.requests r
      where r.id = request_id
        and (r.customer_id = auth.uid() or r.assigned_tech_id = auth.uid())
    )
  );

create policy "participants can update messages (mark read)"
  on public.messages for update
  to authenticated
  using (
    exists (
      select 1 from public.requests r
      where r.id = request_id
        and (r.customer_id = auth.uid() or r.assigned_tech_id = auth.uid())
    )
  );

-- 5. Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references public.requests(id) on delete cascade,
  customer_id uuid not null references public.profiles(id) on delete cascade,
  tech_id uuid not null references public.profiles(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  comment text,
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

create policy "authenticated users can read reviews"
  on public.reviews for select
  to authenticated
  using (true);

create policy "customers can insert reviews for their requests"
  on public.reviews for insert
  to authenticated
  with check (auth.uid() = customer_id);

-- 6. Saved technicians
create table if not exists public.saved_techs (
  customer_id uuid not null references public.profiles(id) on delete cascade,
  tech_id uuid not null references public.profiles(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (customer_id, tech_id)
);

alter table public.saved_techs enable row level security;

create policy "users manage their own saved techs"
  on public.saved_techs for all
  to authenticated
  using (auth.uid() = customer_id)
  with check (auth.uid() = customer_id);

-- Storage buckets
insert into storage.buckets (id, name, public)
values ('problem-images', 'problem-images', true)
on conflict (id) do nothing;

insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;
