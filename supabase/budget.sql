-- ميزانية البيت: الخطة المشتركة. نفّذ الملف كله مرة وحدة بـ SQL Editor.
-- البيانات مشفّرة بالمتصفح قبل ما توصل لهون. الجدول مسكّر، والوصول بس عبر الدوال الثلاثة.
create table if not exists public.budget_sync (
  id         text primary key check (id ~ '^[0-9a-f]{64}$'),
  rev        integer not null default 1,
  data       text not null check (length(data) <= 1000000),
  updated_at timestamptz not null default now()
);
alter table public.budget_sync enable row level security;
revoke all on public.budget_sync from anon, authenticated;

create or replace function public.budget_get(p_id text)
returns table (rev integer, data text)
language sql stable security definer set search_path = ''
as $$ select b.rev, b.data from public.budget_sync b where b.id = p_id $$;

-- بترجع رقم النسخة الجديد، أو -1 إذا حدا سبقنا بتعديل
create or replace function public.budget_put(p_id text, p_rev integer, p_data text)
returns integer
language plpgsql security definer set search_path = ''
as $$
declare v integer;
begin
  if p_rev = 0 then
    -- حد أعلى لعدد الخطط حتى ما يعبّي حدا غريب قاعدة البيانات
    if (select count(*) from public.budget_sync) >= 20 then
      raise exception 'full';
    end if;
    insert into public.budget_sync as b (id, data) values (p_id, p_data)
      on conflict (id) do nothing returning b.rev into v;
  else
    update public.budget_sync b set data = p_data, rev = b.rev + 1, updated_at = now()
      where b.id = p_id and b.rev = p_rev returning b.rev into v;
  end if;
  return coalesce(v, -1);
end $$;

create or replace function public.budget_delete(p_id text)
returns void
language sql security definer set search_path = ''
as $$ delete from public.budget_sync b where b.id = p_id $$;

revoke all on function public.budget_get(text), public.budget_put(text, integer, text), public.budget_delete(text) from public;
grant execute on function public.budget_get(text), public.budget_put(text, integer, text), public.budget_delete(text) to anon, authenticated;
