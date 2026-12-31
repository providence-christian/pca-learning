-- PCA update 2: run after pca-setup-all.sql. Safe to run again.
create table if not exists public.pca_curriculum (
  lesson_id text primary key, subject text not null, title text, teach text, prompt text, task text,
  sort int, hidden boolean not null default false, custom boolean not null default false);
create table if not exists public.pca_settings (key text primary key, value text);
create table if not exists public.pca_room_rules (room_id text primary key references public.pca_rooms(id), lessons_needed int not null default 0);
create table if not exists public.pca_room_blocks (user_id uuid references public.profiles(id) on delete cascade, room_id text references public.pca_rooms(id), primary key (user_id, room_id));

do $$ declare t text; begin
  foreach t in array array['pca_curriculum','pca_settings','pca_room_rules','pca_room_blocks'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('drop policy if exists admin_all on public.%I', t);
    execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('drop policy if exists read_rows on public.%I', t);
  end loop;
end $$;
create policy read_rows on public.pca_curriculum for select to authenticated using (public.is_approved());
create policy read_rows on public.pca_settings for select to authenticated using (public.is_approved());
create policy read_rows on public.pca_room_rules for select to authenticated using (public.is_approved());
create policy read_rows on public.pca_room_blocks for select to authenticated using (user_id = auth.uid());
grant insert, update, delete on public.lessons to authenticated;

-- starting prices and goals (only the first time; change them on your dashboard)
do $$ begin
  if not exists (select 1 from public.pca_room_rules) then
    update public.pca_rooms set coin_cost = 100 where id <> 'bedroom' and coin_cost = 0;
    insert into public.pca_room_rules (room_id, lessons_needed)
    select id, 10 * row_number() over (order by sort_order) from public.pca_rooms where id <> 'bedroom';
  end if;
end $$;

create or replace function public.pca_admin_set_room(p_room text, p_cost int, p_lessons int)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public.is_admin() then raise exception 'Administrator access required.'; end if;
  update public.pca_rooms set coin_cost = greatest(0, p_cost) where id = p_room;
  insert into public.pca_room_rules values (p_room, greatest(0, p_lessons))
  on conflict (room_id) do update set lessons_needed = excluded.lessons_needed;
end; $$;

create or replace function public.pca_admin_lock_room(p_user_id uuid, p_room_id text)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public.is_admin() then raise exception 'Administrator access required.'; end if;
  if p_room_id = 'bedroom' then raise exception 'The bedroom stays open.'; end if;
  delete from public.pca_room_unlocks where user_id = p_user_id and room_id = p_room_id;
  insert into public.pca_room_blocks values (p_user_id, p_room_id) on conflict do nothing;
end; $$;

create or replace function public.pca_admin_open_room(p_user_id uuid, p_room_id text)
returns void language plpgsql security definer set search_path to 'public' as $$
begin
  if not public.is_admin() then raise exception 'Administrator access required.'; end if;
  delete from public.pca_room_blocks where user_id = p_user_id and room_id = p_room_id;
  insert into public.pca_room_unlocks (user_id, room_id) values (p_user_id, p_room_id) on conflict (user_id, room_id) do nothing;
end; $$;

create or replace function public.pca_buy_room(p_room text)
returns void language plpgsql security definer set search_path to 'public' as $$
declare v_user uuid := auth.uid(); v_cost int; v_coins int; v_name text;
begin
  if not public.is_approved() then raise exception 'Not allowed.'; end if;
  select coin_cost, name into v_cost, v_name from public.pca_rooms where id = p_room and is_active;
  if v_cost is null or v_cost <= 0 then raise exception 'This room cannot be bought.'; end if;
  select coins into v_coins from public.pca_wallets where user_id = v_user for update;
  if exists (select 1 from public.pca_room_blocks where user_id = v_user and room_id = p_room) then raise exception 'Your teacher has locked this room.'; end if;
  if exists (select 1 from public.pca_room_unlocks where user_id = v_user and room_id = p_room) then raise exception 'You already have this room.'; end if;
  if v_coins is null or v_coins < v_cost then raise exception 'You do not have enough coins.'; end if;
  update public.pca_wallets set coins = coins - v_cost, updated_at = now() where user_id = v_user;
  insert into public.pca_room_unlocks (user_id, room_id) values (v_user, p_room);
  insert into public.pca_reward_ledger (user_id, reward_type, amount, reason, source) values (v_user, 'coins', -v_cost, 'Bought ' || v_name, 'room_purchase');
end; $$;

create or replace function public.pca_claim_rooms()
returns integer language plpgsql security definer set search_path to 'public' as $$
declare v_user uuid := auth.uid(); v_done int; v_count int;
begin
  if not public.is_approved() then return 0; end if;
  select count(*) into v_done from public.progress where user_id = v_user and completed_at is not null;
  insert into public.pca_room_unlocks (user_id, room_id)
  select v_user, r.room_id from public.pca_room_rules r
  where r.lessons_needed > 0 and v_done >= r.lessons_needed
    and not exists (select 1 from public.pca_room_blocks b where b.user_id = v_user and b.room_id = r.room_id)
  on conflict (user_id, room_id) do nothing;
  get diagnostics v_count = row_count;
  return v_count;
end; $$;
grant execute on function public.pca_admin_set_room(text,int,int), public.pca_admin_lock_room(uuid,text), public.pca_admin_open_room(uuid,text), public.pca_buy_room(text), public.pca_claim_rooms() to authenticated;
