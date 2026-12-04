-- Shar Works: READ-ONLY check of the database setup. Changes nothing.
-- Run in Supabase > SQL Editor, then compare with the "Database" section of SETUP.md.

-- 1. Is Row Level Security on?
select c.relname as table_name, c.relrowsecurity as rls_enabled
from pg_class c join pg_namespace n on n.oid = c.relnamespace
where n.nspname = 'public' and c.relname in ('sw_sites', 'sw_visits');

-- 2. Which policies exist?
select tablename, policyname, cmd, roles, qual as using_rule, with_check
from pg_policies
where schemaname = 'public' and tablename in ('sw_sites', 'sw_visits')
order by tablename, cmd;

-- 3. Does sw_sites.user_id fill itself in? (should be auth.uid())
select table_name, column_name, column_default, is_nullable
from information_schema.columns
where table_schema = 'public' and table_name in ('sw_sites', 'sw_visits')
order by table_name, ordinal_position;

-- 4. Are rows removed when a user or site is deleted? (should say CASCADE)
select tc.table_name, tc.constraint_name, rc.delete_rule
from information_schema.table_constraints tc
join information_schema.referential_constraints rc
  on rc.constraint_name = tc.constraint_name
where tc.table_schema = 'public' and tc.table_name in ('sw_sites', 'sw_visits');

-- 5. Any custom triggers on new users? (a broken one blocks every sign-up)
select tgname, tgenabled from pg_trigger
where tgrelid = 'auth.users'::regclass and not tgisinternal;
