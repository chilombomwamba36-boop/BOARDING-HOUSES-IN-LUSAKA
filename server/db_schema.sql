-- Enable necessary extensions
create extension if not exists "uuid-ossp";

-- Run this in Supabase SQL Editor

-- 1. Profiles Table (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  full_name text,
  role text check (role in ('student', 'owner', 'admin')) default 'student',
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- UNIVERSITIES
create table public.universities (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  location text,
  image_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- BOARDING HOUSES
create table public.boarding_houses (
  id uuid default uuid_generate_v4() primary key,
  owner_id uuid references public.profiles(id) not null,
  university_id uuid references public.universities(id) not null,
  name text not null,
  location text not null,
  distance_to_uni text,
  price numeric not null,
  gender text check (gender in ('male', 'female', 'mixed')),
  rooms_available integer default 0,
  is_verified boolean default false,
  is_featured boolean default false,
  is_pro boolean default false,
  contact_number text,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- BOARDING HOUSE PHOTOS
create table public.boarding_house_photos (
  id uuid default uuid_generate_v4() primary key,
  boarding_house_id uuid references public.boarding_houses(id) on delete cascade not null,
  url text not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- PAYMENTS
create table public.payments (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  amount numeric not null,
  reference_code text not null unique,
  status text check (status in ('pending', 'approved', 'rejected')) default 'pending',
  payment_type text check (payment_type in ('pro', 'featured', 'verification')),
  related_entity_id uuid, -- Use this to link validity to a specific boarding house
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- ENABLE RLS
alter table public.profiles enable row level security;
alter table public.universities enable row level security;
alter table public.boarding_houses enable row level security;
alter table public.boarding_house_photos enable row level security;
alter table public.payments enable row level security;

-- PUBLIC READ ACCESS (Simplification for MVP)
create policy "Public universities are viewable by everyone" on public.universities for select using (true);
create policy "Public boarding houses are viewable by everyone" on public.boarding_houses for select using (true);
create policy "Public photos are viewable by everyone" on public.boarding_house_photos for select using (true);

-- AUTHENTICATED ACCESS
create policy "Users can insert their own profile" on public.profiles for insert with check (auth.uid() = id);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);
create policy "Users can view own profile" on public.profiles for select using (auth.uid() = id);

-- OWNER ACCESS
create policy "Owners can insert boarding houses" on public.boarding_houses for insert with check (auth.uid() = owner_id);
create policy "Owners can update own boarding houses" on public.boarding_houses for update using (auth.uid() = owner_id);

-- ADMIN ACCESS (Needs detailed policy or Service Role usage)
-- For now, relying on Supabase Dashboard or Service Role for Admin ops/verification.
