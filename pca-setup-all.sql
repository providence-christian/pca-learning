-- PCA: run this whole file once. It is safe to run again.
create or replace function public.pca_claim_lesson_rewards()
returns integer language plpgsql security definer set search_path to 'public'
as $$
declare v_user uuid := auth.uid(); v_count integer;
begin
  if not public.is_approved() then return 0; end if;
  perform 1 from public.pca_wallets where user_id = v_user for update;
  if not found then return 0; end if;
  insert into public.pca_reward_ledger (user_id, reward_type, amount, reason, source, details)
  select v_user, 'coins', 10, 'Finished a lesson', 'lesson_complete', jsonb_build_object('lesson_id', p.lesson_id)
  from public.progress p
  where p.user_id = v_user and p.completed_at is not null
    and not exists (select 1 from public.pca_reward_ledger l
      where l.user_id = v_user and l.source = 'lesson_complete' and l.details->>'lesson_id' = p.lesson_id);
  get diagnostics v_count = row_count;
  update public.pca_wallets set coins = coins + v_count * 10, xp = xp + v_count * 20,
    level = (xp + v_count * 20) / 100 + 1, updated_at = now() where user_id = v_user;
  return v_count;
end;
$$;
grant execute on function public.pca_claim_lesson_rewards() to authenticated;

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

-- lets the administrator (only) reset a lesson
grant delete on public.progress to authenticated;
drop policy if exists "admin resets progress" on public.progress;
create policy "admin resets progress" on public.progress
  for delete to authenticated using (public.is_admin());

create table if not exists public.pca_devotions (
  id bigint generated always as identity primary key, day date not null unique,
  reference text not null, verse text not null, thought text, question text);
create table if not exists public.pca_devotion_log (
  user_id uuid references public.profiles(id) on delete cascade, day date, answer text not null,
  primary key (user_id, day));
alter table public.pca_devotions enable row level security;
alter table public.pca_devotion_log enable row level security;
grant select, insert, update, delete on public.pca_devotions to authenticated;
grant select on public.pca_devotion_log to authenticated;
drop policy if exists admin_all on public.pca_devotions;
create policy admin_all on public.pca_devotions for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists read_all on public.pca_devotions;
create policy read_all on public.pca_devotions for select to authenticated using (public.is_approved());
drop policy if exists see_log on public.pca_devotion_log;
create policy see_log on public.pca_devotion_log for select to authenticated using (user_id = auth.uid() or public.is_admin());

create or replace function public.pca_claim_devotion(p_answer text)
returns boolean language plpgsql security definer set search_path to 'public'
as $$
declare v_user uuid := auth.uid();
begin
  if not public.is_approved() or length(trim(coalesce(p_answer,''))) < 10 then return false; end if;
  perform 1 from public.pca_wallets where user_id = v_user for update;
  if not found then return false; end if;
  insert into public.pca_devotion_log values (v_user, (now() at time zone 'America/New_York')::date, trim(p_answer))
  on conflict do nothing;
  if not found then return false; end if;
  update public.pca_wallets set coins = coins + 5, updated_at = now() where user_id = v_user;
  insert into public.pca_reward_ledger (user_id, reward_type, amount, reason, source)
  values (v_user, 'coins', 5, 'Daily devotion', 'devotion');
  return true;
end;
$$;
grant execute on function public.pca_claim_devotion(text) to authenticated;

create table if not exists public.pca_lesson_rules (
  student_id uuid references public.profiles(id) on delete cascade, lesson_id text,
  mode text check (mode in ('locked','open')), due date, primary key (student_id, lesson_id));
alter table public.pca_lesson_rules enable row level security;
grant select, insert, update, delete on public.pca_lesson_rules to authenticated;
drop policy if exists admin_all on public.pca_lesson_rules;
create policy admin_all on public.pca_lesson_rules for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists own_read on public.pca_lesson_rules;
create policy own_read on public.pca_lesson_rules for select to authenticated using (student_id = auth.uid());

insert into public.lessons (id, title, position, published)
select s || '-w' || n, initcap(s) || ' lesson ' || n, 100 + n, true
from unnest(array['math','read','write','life']) as s, generate_series(1,60) as n
on conflict (id) do nothing;
