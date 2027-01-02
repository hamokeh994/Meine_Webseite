-- Karriere Navigator — Supabase Schema
-- نفّذه مرة واحدة: Supabase → SQL Editor → New query → Run
-- اختر منطقة الاتحاد الأوروبي (Frankfurt, eu-central-1) عند إنشاء المشروع (DSGVO).

-- 1) بيانات المستخدم (كائن الحالة S كاملًا) ------------------------------
create table if not exists public.profiles (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  state      jsonb       not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  constraint profiles_state_size check (pg_column_size(state) < 2000000)
);

alter table public.profiles enable row level security;

create policy "profiles_select_own" on public.profiles
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "profiles_update_own" on public.profiles
  for update to authenticated using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
create policy "profiles_delete_own" on public.profiles
  for delete to authenticated using ((select auth.uid()) = user_id);

-- الوقت يُحدَّد من الخادم دائمًا (لا نثق بساعة الجهاز)
create or replace function public.touch_updated_at() returns trigger
language plpgsql as $$
begin
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch before insert or update on public.profiles
  for each row execute function public.touch_updated_at();

-- 2) حالة الاشتراك — القراءة فقط للمستخدم ------------------------------
-- لا توجد سياسات كتابة عمدًا: فقط الـ webhook (service_role) يكتب هنا،
-- حتى لا يستطيع مستخدم أن يجعل نفسه Pro من المتصفح.
create table if not exists public.entitlements (
  user_id             uuid primary key references auth.users(id) on delete cascade,
  status              text not null default 'free',   -- free | active | trialing | canceled
  provider            text,                           -- lemonsqueezy | stripe | paddle
  provider_customer_id text,
  current_period_end  timestamptz,
  updated_at          timestamptz not null default now()
);

alter table public.entitlements enable row level security;

create policy "entitlements_select_own" on public.entitlements
  for select to authenticated using ((select auth.uid()) = user_id);

-- 3) الصلاحيات -----------------------------------------------------------
-- بلا حساب: لا وصول إطلاقًا. بحساب: صفّه هو فقط (تفرضه سياسات RLS أعلاه).
revoke all on public.profiles, public.entitlements from anon, authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select on public.entitlements to authenticated;
revoke all on function public.touch_updated_at() from public, anon, authenticated;
alter function public.touch_updated_at() set search_path = '';

-- 4) حذف الحساب نهائيًا (البريد + كل البيانات) — كل مستخدم يحذف نفسه فقط ----
create or replace function public.delete_my_account() returns void
language sql security definer set search_path = ''
as $$ delete from auth.users where id = (select auth.uid()) $$;
revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
