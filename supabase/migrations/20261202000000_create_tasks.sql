create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade default auth.uid(),
  title text not null check (char_length(trim(title)) between 1 and 200),
  description text check (description is null or char_length(description) <= 2000),
  status text not null default 'pending'
    check (status in ('pending', 'in_progress', 'completed')),
  priority text not null default 'medium'
    check (priority in ('low', 'medium', 'high')),
  due_date date,
  category text,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index if not exists tasks_user_id_idx on public.tasks(user_id);
create index if not exists tasks_user_due_date_idx on public.tasks(user_id, due_date);

alter table public.tasks enable row level security;
alter table public.tasks force row level security;

drop policy if exists "Users can read their own tasks" on public.tasks;
create policy "Users can read their own tasks"
  on public.tasks for select
  using ((select auth.uid()) = user_id);

drop policy if exists "Users can create their own tasks" on public.tasks;
create policy "Users can create their own tasks"
  on public.tasks for insert
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can update their own tasks" on public.tasks;
create policy "Users can update their own tasks"
  on public.tasks for update
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

drop policy if exists "Users can delete their own tasks" on public.tasks;
create policy "Users can delete their own tasks"
  on public.tasks for delete
  using ((select auth.uid()) = user_id);

create or replace function public.set_tasks_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_tasks_updated_at on public.tasks;
create trigger set_tasks_updated_at
  before update on public.tasks
  for each row execute function public.set_tasks_updated_at();

grant select, insert, update, delete on table public.tasks to authenticated;

update public.tasks
set category = 'General'
where category is null or char_length(trim(category)) = 0;

alter table public.tasks
  alter column category set default 'General',
  alter column category set not null;

alter table public.tasks
  drop constraint if exists tasks_category_not_blank;

alter table public.tasks
  add constraint tasks_category_not_blank
  check (char_length(trim(category)) > 0);

create table if not exists public.task_subtasks (
  id uuid primary key default gen_random_uuid(),
  task_id uuid not null references public.tasks(id) on delete cascade,
  title text not null check (char_length(trim(title)) between 1 and 200),
  is_completed boolean not null default false,
  position integer not null default 0 check (position >= 0),
  created_at timestamptz not null default timezone('utc', now())
);

create index if not exists task_subtasks_task_id_position_idx
  on public.task_subtasks(task_id, position);

alter table public.task_subtasks enable row level security;
alter table public.task_subtasks force row level security;

drop policy if exists "Users can read subtasks for their tasks" on public.task_subtasks;
create policy "Users can read subtasks for their tasks"
  on public.task_subtasks for select
  using (
    exists (
      select 1
      from public.tasks
      where tasks.id = task_subtasks.task_id
        and tasks.user_id = (select auth.uid())
    )
  );

drop policy if exists "Users can add subtasks to their tasks" on public.task_subtasks;
create policy "Users can add subtasks to their tasks"
  on public.task_subtasks for insert
  with check (
    exists (
      select 1
      from public.tasks
      where tasks.id = task_subtasks.task_id
        and tasks.user_id = (select auth.uid())
    )
  );

drop policy if exists "Users can update subtasks for their tasks" on public.task_subtasks;
create policy "Users can update subtasks for their tasks"
  on public.task_subtasks for update
  using (
    exists (
      select 1
      from public.tasks
      where tasks.id = task_subtasks.task_id
        and tasks.user_id = (select auth.uid())
    )
  )
  with check (
    exists (
      select 1
      from public.tasks
      where tasks.id = task_subtasks.task_id
        and tasks.user_id = (select auth.uid())
    )
  );

drop policy if exists "Users can delete subtasks for their tasks" on public.task_subtasks;
create policy "Users can delete subtasks for their tasks"
  on public.task_subtasks for delete
  using (
    exists (
      select 1
      from public.tasks
      where tasks.id = task_subtasks.task_id
        and tasks.user_id = (select auth.uid())
    )
  );

grant select, insert, update, delete on table public.task_subtasks to authenticated;
