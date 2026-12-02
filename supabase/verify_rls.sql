-- Run as a Supabase project owner after applying the migration.
-- This confirms RLS is enabled and the table has all owner-based policies.

select relname, relrowsecurity, relforcerowsecurity
from pg_class
where oid in (
  'public.tasks'::regclass,
  'public.task_subtasks'::regclass
)
order by relname;

select policyname, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
  and tablename in ('tasks', 'task_subtasks')
order by tablename, cmd, policyname;
