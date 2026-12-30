create table if not exists public.pca_chores (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  title text not null, days text, on_date date);
create table if not exists public.pca_chore_done (
  chore_id bigint references public.pca_chores(id) on delete cascade,
  day date, primary key (chore_id, day));
create table if not exists public.pca_events (
  id bigint generated always as identity primary key,
  student_id uuid references public.profiles(id) on delete cascade,
  day date not null, title text not null, notes text, done boolean not null default false);
create table if not exists public.pca_grades (
  id bigint generated always as identity primary key,
  student_id uuid not null references public.profiles(id) on delete cascade,
  class text not null, title text not null, score numeric not null,
  total numeric not null check (total > 0), day date not null default current_date, notes text);

alter table public.pca_chores enable row level security;
alter table public.pca_chore_done enable row level security;
alter table public.pca_events enable row level security;
alter table public.pca_grades enable row level security;
grant select, insert, update, delete on public.pca_chores, public.pca_chore_done,
  public.pca_events, public.pca_grades to authenticated;

do $$ declare t text; begin
  foreach t in array array['pca_chores','pca_chore_done','pca_events','pca_grades'] loop
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
  foreach t in array array['pca_chores','pca_events','pca_grades'] loop
    execute format('drop policy if exists own_read on public.%I', t);
    execute format('create policy own_read on public.%I for select to authenticated using (student_id = auth.uid() and public.is_approved())', t);
  end loop;
end $$;

drop policy if exists own_ticks on public.pca_chore_done;
create policy own_ticks on public.pca_chore_done for all to authenticated
  using (public.is_approved() and exists (select 1 from public.pca_chores c where c.id = chore_id and c.student_id = auth.uid()))
  with check (public.is_approved() and exists (select 1 from public.pca_chores c where c.id = chore_id and c.student_id = auth.uid()));
