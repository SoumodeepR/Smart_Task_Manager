-- Run as a Supabase project owner after applying the migration.
-- This confirms RLS is enabled and the table has all owner-based policies.

select relrowsecurity, relforcerowsecurity
from pg_class
where oid = 'public.tasks'::regclass;

select policyname, cmd, qual, with_check
from pg_policies
where schemaname = 'public' and tablename = 'tasks'
order by cmd, policyname;
