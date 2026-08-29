-- HotelPro schema (optional production use)
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  role text not null default 'customer',
  full_name text,
  phone text,
  created_at timestamptz default now()
);

create table if not exists public.hotels (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id),
  name text not null,
  slug text unique not null,
  description text,
  city text,
  country text,
  address text,
  rating numeric default 0,
  price_from numeric default 0,
  category text,
  status text default 'draft',
  created_at timestamptz default now()
);

create table if not exists public.rooms (
  id uuid primary key default gen_random_uuid(),
  hotel_id uuid references public.hotels(id) on delete cascade,
  name text not null,
  type text,
  price numeric not null,
  max_guests int default 2,
  inventory int default 1,
  created_at timestamptz default now()
);

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references public.profiles(id),
  hotel_id uuid references public.hotels(id),
  check_in date not null,
  check_out date not null,
  guests int default 1,
  total numeric not null,
  status text default 'pending',
  created_at timestamptz default now()
);

-- Enable RLS, add policies, etc. (see docs)
