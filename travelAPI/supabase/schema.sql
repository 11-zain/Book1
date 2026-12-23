--creating schema--
create schema if not exists travelapi;

--create table destination inside travelapi--
create table if not exists travelapi.destinations(
  id serial primary key,
  city_name text not null,
  country text not null,
  status text not null default 'Wishlist' check (status in ('Wishlist', 'Visited')),
  year integer null check(year between 2000 and 2100),
  comments varchar(260) null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(city_name,country)
);

-- 1. Remove the old 2-status check constraint
alter table travelapi.destinations
drop constraint if exists destinations_status_check;

--2. updating to 3 status by adding planning
alter table travelapi.destinations
add constraint destinations_status_check
check(status in ('Wishlist','Planning','Visited'));