create extension if not exists "pgcrypto";

create type public.app_role as enum ('user','moderator','admin');
create type public.profile_status as enum ('active','pending','suspended','blocked');
create type public.account_type as enum ('persona','emprendimiento','comercio');
create type public.listing_type as enum ('product','service');
create type public.listing_status as enum ('draft','pending_review','active','paused','sold_out','rejected','archived');
create type public.listing_condition as enum ('new','used','not_applicable');
create type public.listing_modality as enum ('presencial','a_domicilio','remoto','retiro');
create type public.ledger_transaction_type as enum ('purchase','transfer','admin_credit','admin_debit','refund','fee','adjustment','reversal');
create type public.ledger_status as enum ('pending','posted','reversed','failed');
create type public.order_status as enum ('pending','accepted','in_progress','delivered','completed','cancelled','disputed','refunded');
create type public.report_status as enum ('open','under_review','waiting_user','resolved','rejected');
create type public.report_priority as enum ('low','normal','high','urgent');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  first_name text not null default '',
  last_name text not null default '',
  display_name text not null,
  account_type public.account_type not null default 'persona',
  province text not null default '',
  city text not null default '',
  bio text,
  avatar_url text,
  cover_url text,
  interests text[] not null default '{}',
  status public.profile_status not null default 'active',
  verified_at timestamptz,
  accepted_terms_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references public.profiles(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create table public.verification_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  status public.report_status not null default 'open',
  note text,
  reviewed_by uuid references public.profiles(id),
  reviewed_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.categories (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid references public.categories(id),
  name text not null,
  slug text not null unique,
  description text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid not null references public.profiles(id) on delete cascade,
  category_id uuid not null references public.categories(id),
  title text not null,
  slug text not null unique,
  description text not null,
  listing_type public.listing_type not null,
  price_ci bigint not null check (price_ci > 0),
  condition public.listing_condition not null,
  modality public.listing_modality not null,
  province text not null,
  city text not null,
  stock integer not null default 1 check (stock >= 0),
  availability text,
  tags text[] not null default '{}',
  status public.listing_status not null default 'pending_review',
  rejected_reason text,
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings(id) on delete cascade,
  storage_path text not null,
  alt text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  listing_id uuid not null references public.listings(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, listing_id)
);

create table public.wallets (
  id uuid primary key default gen_random_uuid(),
  owner_user_id uuid unique references public.profiles(id) on delete cascade,
  system_account text unique,
  created_at timestamptz not null default now(),
  constraint wallet_owner_or_system check ((owner_user_id is not null) <> (system_account is not null))
);

create table public.ledger_transactions (
  id uuid primary key default gen_random_uuid(),
  transaction_type public.ledger_transaction_type not null,
  status public.ledger_status not null default 'posted',
  external_reference text,
  description text not null,
  initiated_by uuid references public.profiles(id),
  admin_user_id uuid references public.profiles(id),
  metadata jsonb not null default '{}',
  idempotency_key uuid not null unique,
  reversed_transaction_id uuid references public.ledger_transactions(id),
  created_at timestamptz not null default now()
);

create table public.ledger_entries (
  id uuid primary key default gen_random_uuid(),
  transaction_id uuid not null references public.ledger_transactions(id) on delete restrict,
  wallet_id uuid not null references public.wallets(id) on delete restrict,
  amount_ci bigint not null check (amount_ci <> 0),
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references public.profiles(id),
  seller_id uuid not null references public.profiles(id),
  listing_id uuid not null references public.listings(id),
  quantity integer not null default 1 check (quantity > 0),
  unit_price_ci bigint not null check (unit_price_ci > 0),
  total_ci bigint not null check (total_ci > 0),
  status public.order_status not null default 'pending',
  ledger_transaction_id uuid references public.ledger_transactions(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint no_self_order check (buyer_id <> seller_id)
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  listing_id uuid not null references public.listings(id),
  quantity integer not null check (quantity > 0),
  unit_price_ci bigint not null check (unit_price_ci > 0)
);

create table public.conversations (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings(id),
  order_id uuid references public.orders(id),
  direct_subject text,
  created_at timestamptz not null default now()
);

create table public.conversation_members (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  last_read_at timestamptz,
  blocked_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (conversation_id, user_id)
);

create table public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null default auth.uid() references public.profiles(id),
  body text not null check (char_length(body) between 1 and 1000),
  reported_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.ratings (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  reviewer_id uuid not null default auth.uid() references public.profiles(id),
  reviewee_id uuid not null references public.profiles(id),
  score integer not null check (score between 1 and 5),
  comment text,
  reported_at timestamptz,
  created_at timestamptz not null default now(),
  unique (order_id, reviewer_id),
  constraint no_self_rating check (reviewer_id <> reviewee_id)
);

create table public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  type text not null,
  title text not null,
  body text not null,
  href text,
  read_at timestamptz,
  created_at timestamptz not null default now()
);

create table public.reports (
  id uuid primary key default gen_random_uuid(),
  reporter_id uuid not null default auth.uid() references public.profiles(id),
  entity_type text not null check (entity_type in ('listing','user','message','order')),
  entity_id uuid not null,
  reason text not null,
  description text not null,
  evidence_url text,
  status public.report_status not null default 'open',
  priority public.report_priority not null default 'normal',
  assigned_to uuid references public.profiles(id),
  resolution text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.disputes (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id),
  report_id uuid references public.reports(id),
  status public.report_status not null default 'open',
  resolution text,
  created_at timestamptz not null default now()
);

create table public.admin_audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id),
  action text not null,
  entity text not null,
  entity_id uuid,
  before_data jsonb,
  after_data jsonb,
  ip inet,
  user_agent text,
  created_at timestamptz not null default now()
);

create table public.app_settings (
  key text primary key,
  value jsonb not null,
  updated_by uuid references public.profiles(id),
  updated_at timestamptz not null default now()
);

create index profiles_status_idx on public.profiles(status);
create index listings_search_idx on public.listings using gin (to_tsvector('spanish', title || ' ' || description));
create index listings_status_idx on public.listings(status, created_at desc);
create index ledger_entries_wallet_idx on public.ledger_entries(wallet_id, created_at desc);
create index orders_participants_idx on public.orders(buyer_id, seller_id, created_at desc);
create index messages_conversation_idx on public.messages(conversation_id, created_at desc);
create index notifications_user_idx on public.notifications(user_id, read_at, created_at desc);

create or replace function public.has_role(p_role public.app_role)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = (select auth.uid()) and role = p_role
  );
$$;
revoke all on function public.has_role(public.app_role) from public;
grant execute on function public.has_role(public.app_role) to authenticated;

create or replace function public.is_admin_or_moderator()
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select public.has_role('admin') or public.has_role('moderator');
$$;
revoke all on function public.is_admin_or_moderator() from public;
grant execute on function public.is_admin_or_moderator() to authenticated;

create or replace function public.current_wallet_id()
returns uuid
language sql
security definer
set search_path = public
stable
as $$
  select id from public.wallets where owner_user_id = (select auth.uid());
$$;
revoke all on function public.current_wallet_id() from public;
grant execute on function public.current_wallet_id() to authenticated;

create view public.wallet_balances
with (security_invoker = true)
as
select w.id as wallet_id, w.owner_user_id, w.system_account, coalesce(sum(le.amount_ci), 0)::bigint as balance_ci
from public.wallets w
left join public.ledger_entries le on le.wallet_id = w.id
group by w.id;

create view public.listing_cards
with (security_invoker = true)
as
select l.id, l.slug, l.title, l.description, l.price_ci, l.listing_type, l.modality, l.province, l.city, l.stock, l.status,
       c.name as category_name, p.display_name as seller_name,
       coalesce(avg(r.score), 0)::numeric(2,1) as seller_rating
from public.listings l
join public.categories c on c.id = l.category_id
join public.profiles p on p.id = l.seller_id
left join public.ratings r on r.reviewee_id = l.seller_id
group by l.id, c.name, p.display_name;

create or replace function public.ensure_wallet_for_user(p_user_id uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare v_wallet_id uuid;
begin
  insert into public.wallets(owner_user_id)
  values (p_user_id)
  on conflict (owner_user_id) do nothing;
  select id into v_wallet_id from public.wallets where owner_user_id = p_user_id;
  return v_wallet_id;
end;
$$;
revoke all on function public.ensure_wallet_for_user(uuid) from public;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles(id, first_name, last_name, display_name, account_type, province, city, accepted_terms_at)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'first_name', ''),
    coalesce(new.raw_user_meta_data->>'last_name', ''),
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1)),
    coalesce((new.raw_user_meta_data->>'account_type')::public.account_type, 'persona'),
    coalesce(new.raw_user_meta_data->>'province', ''),
    coalesce(new.raw_user_meta_data->>'city', ''),
    coalesce((new.raw_user_meta_data->>'accepted_terms_at')::timestamptz, now())
  );
  insert into public.user_roles(user_id, role) values (new.id, 'user');
  perform public.ensure_wallet_for_user(new.id);
  return new;
end;
$$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

insert into public.wallets(system_account)
values ('system_issuance'), ('system_fees'), ('system_adjustments')
on conflict (system_account) do nothing;

create or replace function public.wallet_balance(p_wallet_id uuid)
returns bigint
language sql
security definer
set search_path = public
stable
as $$
  select coalesce(sum(amount_ci), 0)::bigint from public.ledger_entries where wallet_id = p_wallet_id;
$$;
revoke all on function public.wallet_balance(uuid) from public;

create or replace function public.rpc_transfer_credits(p_recipient_id uuid, p_amount_ci bigint, p_concept text, p_idempotency_key uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_sender uuid := auth.uid();
  v_sender_wallet uuid;
  v_recipient_wallet uuid;
  v_tx uuid;
begin
  if v_sender is null then raise exception 'Necesitas iniciar sesion.'; end if;
  if p_amount_ci <= 0 then raise exception 'Importe invalido.'; end if;
  if v_sender = p_recipient_id then raise exception 'No podes transferirte creditos a vos mismo.'; end if;
  if exists (select 1 from public.ledger_transactions where idempotency_key = p_idempotency_key) then
    select id into v_tx from public.ledger_transactions where idempotency_key = p_idempotency_key;
    return v_tx;
  end if;
  v_sender_wallet := public.ensure_wallet_for_user(v_sender);
  v_recipient_wallet := public.ensure_wallet_for_user(p_recipient_id);
  perform pg_advisory_xact_lock(hashtext(v_sender_wallet::text));
  if public.wallet_balance(v_sender_wallet) < p_amount_ci then raise exception 'Saldo insuficiente.'; end if;
  insert into public.ledger_transactions(transaction_type, description, initiated_by, idempotency_key)
  values ('transfer', p_concept, v_sender, p_idempotency_key) returning id into v_tx;
  insert into public.ledger_entries(transaction_id, wallet_id, amount_ci)
  values (v_tx, v_sender_wallet, -p_amount_ci), (v_tx, v_recipient_wallet, p_amount_ci);
  insert into public.notifications(user_id, type, title, body, href)
  values (p_recipient_id, 'transfer_received', 'Transferencia recibida', p_concept, '/panel/billetera');
  return v_tx;
end;
$$;
revoke all on function public.rpc_transfer_credits(uuid,bigint,text,uuid) from public;
grant execute on function public.rpc_transfer_credits(uuid,bigint,text,uuid) to authenticated;

create or replace function public.rpc_purchase_listing(p_listing_id uuid, p_quantity integer, p_idempotency_key uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_buyer uuid := auth.uid();
  v_listing public.listings%rowtype;
  v_total bigint;
  v_buyer_wallet uuid;
  v_seller_wallet uuid;
  v_tx uuid;
  v_order uuid;
begin
  if v_buyer is null then raise exception 'Necesitas iniciar sesion.'; end if;
  if p_quantity <= 0 then raise exception 'Cantidad invalida.'; end if;
  if exists (select 1 from public.ledger_transactions where idempotency_key = p_idempotency_key) then
    select id into v_tx from public.ledger_transactions where idempotency_key = p_idempotency_key;
    return v_tx;
  end if;
  select * into v_listing from public.listings where id = p_listing_id for update;
  if not found or v_listing.status <> 'active' then raise exception 'Publicacion no disponible.'; end if;
  if v_listing.seller_id = v_buyer then raise exception 'No podes comprar tu propia publicacion.'; end if;
  if v_listing.stock < p_quantity then raise exception 'Stock insuficiente.'; end if;
  v_total := v_listing.price_ci * p_quantity;
  v_buyer_wallet := public.ensure_wallet_for_user(v_buyer);
  v_seller_wallet := public.ensure_wallet_for_user(v_listing.seller_id);
  perform pg_advisory_xact_lock(hashtext(v_buyer_wallet::text));
  if public.wallet_balance(v_buyer_wallet) < v_total then raise exception 'Saldo insuficiente.'; end if;
  update public.listings set stock = stock - p_quantity, status = case when stock - p_quantity = 0 then 'sold_out' else status end where id = p_listing_id;
  insert into public.ledger_transactions(transaction_type, description, initiated_by, idempotency_key, metadata)
  values ('purchase', 'Compra de publicacion', v_buyer, p_idempotency_key, jsonb_build_object('listing_id', p_listing_id, 'quantity', p_quantity)) returning id into v_tx;
  insert into public.ledger_entries(transaction_id, wallet_id, amount_ci)
  values (v_tx, v_buyer_wallet, -v_total), (v_tx, v_seller_wallet, v_total);
  insert into public.orders(buyer_id, seller_id, listing_id, quantity, unit_price_ci, total_ci, status, ledger_transaction_id)
  values (v_buyer, v_listing.seller_id, p_listing_id, p_quantity, v_listing.price_ci, v_total, 'accepted', v_tx) returning id into v_order;
  insert into public.order_items(order_id, listing_id, quantity, unit_price_ci) values (v_order, p_listing_id, p_quantity, v_listing.price_ci);
  insert into public.notifications(user_id, type, title, body, href)
  values (v_buyer, 'purchase_created', 'Compra realizada', v_listing.title, '/panel/compras'),
         (v_listing.seller_id, 'sale_received', 'Venta recibida', v_listing.title, '/panel/ventas');
  return v_tx;
end;
$$;
revoke all on function public.rpc_purchase_listing(uuid,integer,uuid) from public;
grant execute on function public.rpc_purchase_listing(uuid,integer,uuid) to authenticated;

create or replace function public.rpc_admin_credit_adjustment(p_user_id uuid, p_amount_ci bigint, p_operation public.ledger_transaction_type, p_reason text, p_idempotency_key uuid)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_admin uuid := auth.uid();
  v_user_wallet uuid;
  v_system_wallet uuid;
  v_tx uuid;
  v_user_delta bigint;
begin
  if not public.has_role('admin') then raise exception 'Solo administradores.'; end if;
  if p_operation not in ('admin_credit','admin_debit','adjustment') then raise exception 'Operacion administrativa invalida.'; end if;
  if p_amount_ci <= 0 then raise exception 'Importe invalido.'; end if;
  if exists (select 1 from public.ledger_transactions where idempotency_key = p_idempotency_key) then
    select id into v_tx from public.ledger_transactions where idempotency_key = p_idempotency_key;
    return v_tx;
  end if;
  v_user_wallet := public.ensure_wallet_for_user(p_user_id);
  select id into v_system_wallet from public.wallets where system_account = case when p_operation = 'adjustment' then 'system_adjustments' else 'system_issuance' end;
  v_user_delta := case when p_operation = 'admin_debit' then -p_amount_ci else p_amount_ci end;
  if v_user_delta < 0 and public.wallet_balance(v_user_wallet) < p_amount_ci then raise exception 'Saldo insuficiente para debito administrativo.'; end if;
  insert into public.ledger_transactions(transaction_type, description, initiated_by, admin_user_id, idempotency_key)
  values (p_operation, p_reason, p_user_id, v_admin, p_idempotency_key) returning id into v_tx;
  insert into public.ledger_entries(transaction_id, wallet_id, amount_ci)
  values (v_tx, v_user_wallet, v_user_delta), (v_tx, v_system_wallet, -v_user_delta);
  insert into public.admin_audit_logs(actor_id, action, entity, entity_id, after_data)
  values (v_admin, p_operation::text, 'wallet', p_user_id, jsonb_build_object('amount_ci', p_amount_ci, 'reason', p_reason));
  return v_tx;
end;
$$;
revoke all on function public.rpc_admin_credit_adjustment(uuid,bigint,public.ledger_transaction_type,text,uuid) from public;
grant execute on function public.rpc_admin_credit_adjustment(uuid,bigint,public.ledger_transaction_type,text,uuid) to authenticated;

alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.verification_requests enable row level security;
alter table public.categories enable row level security;
alter table public.listings enable row level security;
alter table public.listing_images enable row level security;
alter table public.favorites enable row level security;
alter table public.wallets enable row level security;
alter table public.ledger_transactions enable row level security;
alter table public.ledger_entries enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.conversations enable row level security;
alter table public.conversation_members enable row level security;
alter table public.messages enable row level security;
alter table public.ratings enable row level security;
alter table public.notifications enable row level security;
alter table public.reports enable row level security;
alter table public.disputes enable row level security;
alter table public.admin_audit_logs enable row level security;
alter table public.app_settings enable row level security;

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.listing_cards to anon, authenticated;
grant select, insert, update, delete on all tables in schema public to authenticated;
grant usage, select on all sequences in schema public to authenticated;

create policy "profiles public read" on public.profiles for select to anon, authenticated using (status = 'active' or id = (select auth.uid()) or public.is_admin_or_moderator());
create policy "profiles own update" on public.profiles for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "roles own read" on public.user_roles for select to authenticated using (user_id = (select auth.uid()) or public.has_role('admin'));
create policy "roles admin manage" on public.user_roles for all to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "categories public read" on public.categories for select to anon, authenticated using (is_active = true or public.is_admin_or_moderator());
create policy "categories admin manage" on public.categories for all to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));
create policy "listings public active" on public.listings for select to anon, authenticated using (status = 'active' or seller_id = (select auth.uid()) or public.is_admin_or_moderator());
create policy "listings owner insert" on public.listings for insert to authenticated with check (seller_id = (select auth.uid()));
create policy "listings owner update" on public.listings for update to authenticated using (seller_id = (select auth.uid()) or public.is_admin_or_moderator()) with check (seller_id = (select auth.uid()) or public.is_admin_or_moderator());
create policy "listing images read" on public.listing_images for select to anon, authenticated using (exists (select 1 from public.listings l where l.id = listing_id and (l.status = 'active' or l.seller_id = (select auth.uid()) or public.is_admin_or_moderator())));
create policy "favorites own" on public.favorites for all to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy "wallet own read" on public.wallets for select to authenticated using (owner_user_id = (select auth.uid()) or public.has_role('admin'));
create policy "ledger tx participant read" on public.ledger_transactions for select to authenticated using (initiated_by = (select auth.uid()) or admin_user_id = (select auth.uid()) or public.has_role('admin') or exists (select 1 from public.ledger_entries le join public.wallets w on w.id = le.wallet_id where le.transaction_id = ledger_transactions.id and w.owner_user_id = (select auth.uid())));
create policy "ledger entries participant read" on public.ledger_entries for select to authenticated using (public.has_role('admin') or exists (select 1 from public.wallets w where w.id = wallet_id and w.owner_user_id = (select auth.uid())));
create policy "orders participant read" on public.orders for select to authenticated using (buyer_id = (select auth.uid()) or seller_id = (select auth.uid()) or public.is_admin_or_moderator());
create policy "order items participant read" on public.order_items for select to authenticated using (exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = (select auth.uid()) or o.seller_id = (select auth.uid()) or public.is_admin_or_moderator())));
create policy "conversation members read" on public.conversations for select to authenticated using (public.is_admin_or_moderator() or exists (select 1 from public.conversation_members cm where cm.conversation_id = id and cm.user_id = (select auth.uid())));
create policy "conversation member rows" on public.conversation_members for select to authenticated using (user_id = (select auth.uid()) or public.is_admin_or_moderator() or exists (select 1 from public.conversation_members cm where cm.conversation_id = conversation_id and cm.user_id = (select auth.uid())));
create policy "messages participant read" on public.messages for select to authenticated using (public.is_admin_or_moderator() or exists (select 1 from public.conversation_members cm where cm.conversation_id = messages.conversation_id and cm.user_id = (select auth.uid())));
create policy "messages sender insert" on public.messages for insert to authenticated with check (sender_id = (select auth.uid()) and exists (select 1 from public.conversation_members cm where cm.conversation_id = messages.conversation_id and cm.user_id = (select auth.uid())));
create policy "ratings participant read" on public.ratings for select to anon, authenticated using (true);
create policy "ratings participant insert" on public.ratings for insert to authenticated with check (reviewer_id = (select auth.uid()) and exists (select 1 from public.orders o where o.id = order_id and o.status in ('completed','delivered') and (o.buyer_id = (select auth.uid()) or o.seller_id = (select auth.uid()))));
create policy "notifications own" on public.notifications for all to authenticated using (user_id = (select auth.uid()) or public.has_role('admin')) with check (user_id = (select auth.uid()) or public.has_role('admin'));
create policy "reports own or moderator" on public.reports for select to authenticated using (reporter_id = (select auth.uid()) or public.is_admin_or_moderator());
create policy "reports own insert" on public.reports for insert to authenticated with check (reporter_id = (select auth.uid()));
create policy "reports moderator update" on public.reports for update to authenticated using (public.is_admin_or_moderator()) with check (public.is_admin_or_moderator());
create policy "disputes participant read" on public.disputes for select to authenticated using (public.is_admin_or_moderator() or exists (select 1 from public.orders o where o.id = order_id and (o.buyer_id = (select auth.uid()) or o.seller_id = (select auth.uid()))));
create policy "audit admin read" on public.admin_audit_logs for select to authenticated using (public.has_role('admin'));
create policy "settings admin manage" on public.app_settings for all to authenticated using (public.has_role('admin')) with check (public.has_role('admin'));

insert into public.categories(name, slug, description) values
('Oficios', 'oficios', 'Arreglos, instalaciones y mantenimiento.'),
('Alimentos', 'alimentos', 'Producciones caseras y comercios locales.'),
('Educacion', 'educacion', 'Clases, tutorias y talleres.'),
('Diseno', 'diseno', 'Imagen, fotografia, redes y comunicacion.'),
('Tecnologia', 'tecnologia', 'Soporte, reparacion y servicios digitales.')
on conflict (slug) do nothing;
