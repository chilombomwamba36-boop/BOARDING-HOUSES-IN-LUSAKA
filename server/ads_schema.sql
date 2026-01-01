-- Advertising System Table

create table public.advertisements (
  id uuid default gen_random_uuid() primary key,
  image_url text not null,
  link text,
  start_date timestamp with time zone default timezone('utc'::text, now()),
  end_date timestamp with time zone,
  paid_by_user uuid references public.profiles(id),
  status text check (status in ('pending', 'active', 'expired', 'rejected')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable RLS
alter table public.advertisements enable row level security;

-- Policies
create policy "Active ads are viewable by everyone" on public.advertisements for select using (status = 'active');
create policy "Users can view own ads" on public.advertisements for select using (auth.uid() = paid_by_user);
create policy "Users can insert ads (submission)" on public.advertisements for insert with check (auth.uid() = paid_by_user);
-- Admin policy (handled by service role or explicit admin check if implementing admin UI with client key)
create policy "Admins can update ads" on public.advertisements for update using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
