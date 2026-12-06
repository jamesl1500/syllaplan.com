-- Supabase's default privileges grant EXECUTE on new public functions to `anon`, which the
-- original migration's `revoke ... from public` doesn't remove. The function already rejects
-- unauthenticated callers (auth.uid() is null -> exception), but it should not be callable
-- by anon at all. Idempotent.
revoke execute on function public.regenerate_calendar_feed_token() from anon;
