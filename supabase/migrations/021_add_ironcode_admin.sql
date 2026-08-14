update public.profiles
set is_admin = true
where lower(email) in (
  'admin@example.com',
  'ironcodeofficial@gmail.com',
  'mudasarimamofficial@gmail.com'
);

drop function if exists public.is_admin();
create or replace function public.is_admin()
returns boolean
language sql security definer
as $$
  select exists (
    select 1
    from public.profiles p
    where p.id = auth.uid() and p.is_admin = true
  ) or coalesce(auth.jwt() ->> 'email', '') in (
    'mudasarimamofficial@gmail.com',
    'ironcodeofficial@gmail.com',
    'admin@example.com'
  );
$$;
