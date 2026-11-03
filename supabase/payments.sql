-- Karriere Navigator — إضافات الدفع (شغّله بعد schema.sql)
-- Supabase → SQL Editor → New query → Run
alter table public.entitlements
  add column if not exists provider_subscription_id text,
  add column if not exists provider_updated_at timestamptz;
-- الكتابة في هذا الجدول تتم من الـ webhook فقط (service_role). لا سياسات كتابة للمستخدم.
