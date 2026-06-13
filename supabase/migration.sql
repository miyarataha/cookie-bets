-- =========================================================
-- Cookie Bets — Supabase schema migration
-- À exécuter une fois dans Supabase SQL Editor (SQL Editor > New query > Run)
-- =========================================================

create extension if not exists pgcrypto;

-- ---------------------------------------------------------
-- 1. profiles
-- ---------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  balance numeric not null default 1000 check (balance >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------
-- 2. bets
-- ---------------------------------------------------------
create table if not exists public.bets (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  event_label text not null,
  market text not null,
  odds numeric not null,
  stake numeric not null check (stake > 0),
  potential_win numeric not null,
  status text not null default 'pending' check (status in ('pending', 'won', 'lost')),
  created_at timestamptz not null default now()
);

create index if not exists bets_user_id_idx on public.bets (user_id);

-- ---------------------------------------------------------
-- 3. transactions
-- ---------------------------------------------------------
create table if not exists public.transactions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  type text not null check (type in ('deposit', 'bet', 'win')),
  amount numeric not null,
  description text not null,
  created_at timestamptz not null default now()
);

create index if not exists transactions_user_id_idx on public.transactions (user_id);

-- ---------------------------------------------------------
-- 4. Row Level Security
-- ---------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.bets enable row level security;
alter table public.transactions enable row level security;

create policy "Profiles are viewable by owner"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Profiles are updatable by owner"
  on public.profiles for update
  using (auth.uid() = id);

create policy "Bets are viewable by owner"
  on public.bets for select
  using (auth.uid() = user_id);

create policy "Bets are insertable by owner"
  on public.bets for insert
  with check (auth.uid() = user_id);

create policy "Transactions are viewable by owner"
  on public.transactions for select
  using (auth.uid() = user_id);

create policy "Transactions are insertable by owner"
  on public.transactions for insert
  with check (auth.uid() = user_id);

-- ---------------------------------------------------------
-- 5. New user provisioning trigger
--    Creates a profile row + a "welcome bonus" transaction
--    whenever a new row is inserted into auth.users.
-- ---------------------------------------------------------
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, username, balance)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1)),
    1000
  );

  insert into public.transactions (user_id, type, amount, description)
  values (new.id, 'deposit', 1000, 'Bonus de bienvenue');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------
-- 6. place_bet RPC — atomic bet placement
--    Decrements balance, inserts bet row, inserts transaction row,
--    all in a single transaction. Raises an exception if the stake
--    exceeds the current balance (caught client-side as an error).
-- ---------------------------------------------------------
create or replace function public.place_bet(
  p_event_label text,
  p_market text,
  p_odds numeric,
  p_stake numeric,
  p_potential_win numeric
)
returns public.bets
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user_id uuid := auth.uid();
  v_balance numeric;
  v_bet public.bets;
begin
  if v_user_id is null then
    raise exception 'Not authenticated';
  end if;

  if p_stake <= 0 then
    raise exception 'Stake must be greater than zero';
  end if;

  -- Lock the profile row to avoid race conditions on concurrent bets
  select balance into v_balance
  from public.profiles
  where id = v_user_id
  for update;

  if v_balance is null then
    raise exception 'Profile not found';
  end if;

  if p_stake > v_balance then
    raise exception 'Insufficient balance';
  end if;

  update public.profiles
  set balance = balance - p_stake, updated_at = now()
  where id = v_user_id;

  insert into public.bets (user_id, event_label, market, odds, stake, potential_win, status)
  values (v_user_id, p_event_label, p_market, p_odds, p_stake, p_potential_win, 'pending')
  returning * into v_bet;

  insert into public.transactions (user_id, type, amount, description)
  values (v_user_id, 'bet', -p_stake, p_event_label || ' — ' || p_market);

  return v_bet;
end;
$$;

grant execute on function public.place_bet(text, text, numeric, numeric, numeric) to authenticated;
