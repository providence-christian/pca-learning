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
