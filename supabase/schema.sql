create table public.estimate_requests (
  id uuid primary key,
  created_at timestamptz not null default now(),
  first_name text not null,
  last_name text not null,
  email text not null,
  mobile text not null,
  address text not null,
  city text not null,
  zip text not null,
  description text not null,
  photo_paths text[] not null default '{}'
);

alter table public.estimate_requests enable row level security;

create policy "Anyone can submit an estimate request"
  on public.estimate_requests for insert
  to anon
  with check (true);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('estimate-photos', 'estimate-photos', false, 10485760, array['image/*']);

create policy "Anyone can upload estimate photos"
  on storage.objects for insert
  to anon
  with check (bucket_id = 'estimate-photos');
