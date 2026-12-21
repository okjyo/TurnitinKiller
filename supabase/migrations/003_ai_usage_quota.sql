-- ============================================================
-- Daily AI usage quota
-- Records each AI-backed action (analyze, reanalyze, similarity)
-- and enforces a per-user limit over a rolling 24-hour window.
--
-- Users can read their own usage but cannot insert, edit or
-- delete it directly: the only way to add a row is through
-- consume_ai_quota(), which checks the limit first.
-- ============================================================

create table public.ai_usage (
  id          bigint generated always as identity primary key,
  user_id     uuid not null references auth.users(id) on delete cascade,
  kind        text not null check (kind in ('analysis', 'similarity')),
  created_at  timestamptz not null default now()
);

comment on table public.ai_usage is 'One row per AI-backed action, used for daily quotas';

create index idx_ai_usage_user_kind_time
  on public.ai_usage(user_id, kind, created_at desc);

alter table public.ai_usage enable row level security;

create policy "Users can view own AI usage"
  on public.ai_usage for select
  using (auth.uid() = user_id);

-- No insert/update/delete policies: writes go through the function below.

-- ─────────────────────────────────────────────
-- consume_ai_quota(kind, daily_limit)
-- Atomically checks the caller's usage in the last 24 hours and,
-- if under the limit, records one more use.
-- Returns: { allowed, used, limit, resets_at }
-- ─────────────────────────────────────────────
create or replace function public.consume_ai_quota(p_kind text, p_limit int)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user   uuid := auth.uid();
  v_used   int;
  v_oldest timestamptz;
begin
  if v_user is null then
    raise exception 'Not authenticated';
  end if;

  if p_kind not in ('analysis', 'similarity') then
    raise exception 'Unknown quota kind: %', p_kind;
  end if;

  -- Serialize concurrent requests from the same user so two
  -- simultaneous calls cannot both slip under the limit.
  perform pg_advisory_xact_lock(hashtext(v_user::text || ':' || p_kind));

  select count(*), min(created_at)
    into v_used, v_oldest
    from public.ai_usage
   where user_id = v_user
     and kind = p_kind
     and created_at > now() - interval '24 hours';

  if v_used >= p_limit then
    return jsonb_build_object(
      'allowed', false,
      'used', v_used,
      'limit', p_limit,
      'resets_at', v_oldest + interval '24 hours'
    );
  end if;

  insert into public.ai_usage (user_id, kind) values (v_user, p_kind);

  return jsonb_build_object(
    'allowed', true,
    'used', v_used + 1,
    'limit', p_limit,
    'resets_at', coalesce(v_oldest, now()) + interval '24 hours'
  );
end;
$$;

revoke all on function public.consume_ai_quota(text, int) from public, anon;
grant execute on function public.consume_ai_quota(text, int) to authenticated;
