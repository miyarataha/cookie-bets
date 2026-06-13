-- =========================================================
-- Cookie Bets — Fix: lock down write access on profiles/bets/transactions
-- À exécuter une fois dans Supabase SQL Editor (SQL Editor > New query > Run)
--
-- Pourquoi : ces policies permettaient à un utilisateur connecté de
-- modifier directement son solde (profiles.balance) ou d'insérer de
-- faux paris/transactions via l'API REST, en contournant entièrement
-- la fonction place_bet(). Aucune écriture cliente n'utilise ces
-- policies — toutes les écritures passent par handle_new_user() et
-- place_bet(), qui sont `security definer` et contournent RLS.
-- =========================================================

drop policy if exists "Profiles are updatable by owner" on public.profiles;
drop policy if exists "Bets are insertable by owner" on public.bets;
drop policy if exists "Transactions are insertable by owner" on public.transactions;
