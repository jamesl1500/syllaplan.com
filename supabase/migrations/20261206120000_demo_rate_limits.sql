-- Rate-limit counters for the public, no-signup demo (POST /api/demo/extract).
--
-- The demo spends Anthropic credits for anonymous visitors, so every request
-- is counted per (hashed) client IP and against a global daily budget. The
-- check-and-increment is a single atomic upsert so concurrent requests can't
-- race past the limit.
--
-- Only the server (service_role key) may touch this: RLS is enabled with NO
-- policies and all privileges are revoked from anon/authenticated, so the
-- table and function are unreachable from a browser.

create table if not exists public.demo_rate_limits (
  key          text primary key,
  window_start timestamptz not null default now(),
  hits         integer not null default 0
);

alter table public.demo_rate_limits enable row level security;
revoke all on table public.demo_rate_limits from anon, authenticated;

-- Returns true when the request is within the limit, false when it should be rejected.
create or replace function public.demo_rate_limit_hit(
  p_key text,
  p_limit integer,
  p_window_seconds integer
)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hits integer;
begin
  if p_key is null or length(p_key) = 0 or length(p_key) > 128
     or p_limit < 1 or p_window_seconds < 1 then
    raise exception 'invalid rate limit arguments';
  end if;

  insert into public.demo_rate_limits as r (key, window_start, hits)
  values (p_key, now(), 1)
  on conflict (key) do update set
    window_start = case
      when r.window_start < now() - make_interval(secs => p_window_seconds) then now()
      else r.window_start end,
    hits = case
      when r.window_start < now() - make_interval(secs => p_window_seconds) then 1
      else r.hits + 1 end
  returning hits into v_hits;

  -- Opportunistic cleanup so the table never grows without bound (no pg_cron needed).
  if random() < 0.01 then
    delete from public.demo_rate_limits where window_start < now() - interval '2 days';
  end if;

  return v_hits <= p_limit;
end;
$$;

revoke execute on function public.demo_rate_limit_hit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.demo_rate_limit_hit(text, integer, integer) to service_role;
