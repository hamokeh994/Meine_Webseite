-- Karriere Navigator — حدّ استخدام الذكاء الاصطناعي اليومي (شغّله بعد schema.sql)
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users(id) on delete cascade,
  day     date not null default (now() at time zone 'utc')::date,
  n       int  not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
-- لا سياسات: لا قراءة ولا كتابة من المتصفح. الدالة ai-tailor (service_role) فقط.

-- يزيد العدّاد ذرّيًا ويعيد القيمة الجديدة، أو null إن بلغ المستخدم حدّه اليومي
create or replace function public.ai_bump_usage(p_user uuid, p_limit int)
returns int language plpgsql security definer set search_path = public as $$
declare v int;
begin
  insert into public.ai_usage(user_id, day, n)
    values (p_user, (now() at time zone 'utc')::date, 1)
  on conflict (user_id, day) do update set n = public.ai_usage.n + 1
    where public.ai_usage.n < p_limit
  returning n into v;
  return v;
end $$;
revoke all on function public.ai_bump_usage(uuid, int) from public, anon, authenticated;
grant execute on function public.ai_bump_usage(uuid, int) to service_role;
