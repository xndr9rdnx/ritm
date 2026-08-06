create extension if not exists pgcrypto;

create table if not exists public.groups (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  color text,
  direction text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.students (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  phone text,
  telegram text,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.group_students (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  group_id uuid not null references public.groups(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  joined_at date not null default current_date,
  left_at date,
  unique (group_id, student_id)
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  group_id uuid references public.groups(id) on delete set null,
  title text not null,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  status text not null default 'planned',
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint lessons_time_order check (ends_at > starts_at),
  constraint lessons_status_check check (
    status in ('planned', 'completed', 'cancelled_by_teacher', 'cancelled_by_group', 'moved', 'no_show')
  )
);

create table if not exists public.attendance (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  student_id uuid not null references public.students(id) on delete cascade,
  status text not null default 'unknown',
  attended_minutes integer not null default 0,
  note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (lesson_id, student_id),
  constraint attendance_status_check check (status in ('unknown', 'present', 'absent', 'late', 'excused')),
  constraint attendance_minutes_check check (attended_minutes >= 0)
);

create index if not exists groups_owner_id_idx on public.groups(owner_id);
create index if not exists students_owner_id_idx on public.students(owner_id);
create index if not exists group_students_group_id_idx on public.group_students(group_id);
create index if not exists group_students_student_id_idx on public.group_students(student_id);
create index if not exists lessons_owner_starts_at_idx on public.lessons(owner_id, starts_at);
create index if not exists lessons_group_id_idx on public.lessons(group_id);
create index if not exists attendance_lesson_id_idx on public.attendance(lesson_id);
create index if not exists attendance_student_id_idx on public.attendance(student_id);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists groups_set_updated_at on public.groups;
create trigger groups_set_updated_at
before update on public.groups
for each row execute function public.set_updated_at();

drop trigger if exists students_set_updated_at on public.students;
create trigger students_set_updated_at
before update on public.students
for each row execute function public.set_updated_at();

drop trigger if exists lessons_set_updated_at on public.lessons;
create trigger lessons_set_updated_at
before update on public.lessons
for each row execute function public.set_updated_at();

drop trigger if exists attendance_set_updated_at on public.attendance;
create trigger attendance_set_updated_at
before update on public.attendance
for each row execute function public.set_updated_at();

alter table public.groups enable row level security;
alter table public.students enable row level security;
alter table public.group_students enable row level security;
alter table public.lessons enable row level security;
alter table public.attendance enable row level security;

create policy "Users can read own groups"
on public.groups for select
to authenticated
using (owner_id = auth.uid());

create policy "Users can insert own groups"
on public.groups for insert
to authenticated
with check (owner_id = auth.uid());

create policy "Users can update own groups"
on public.groups for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "Users can delete own groups"
on public.groups for delete
to authenticated
using (owner_id = auth.uid());

create policy "Users can read own students"
on public.students for select
to authenticated
using (owner_id = auth.uid());

create policy "Users can insert own students"
on public.students for insert
to authenticated
with check (owner_id = auth.uid());

create policy "Users can update own students"
on public.students for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "Users can delete own students"
on public.students for delete
to authenticated
using (owner_id = auth.uid());

create policy "Users can read own group students"
on public.group_students for select
to authenticated
using (owner_id = auth.uid());

create policy "Users can insert own group students"
on public.group_students for insert
to authenticated
with check (owner_id = auth.uid());

create policy "Users can update own group students"
on public.group_students for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "Users can delete own group students"
on public.group_students for delete
to authenticated
using (owner_id = auth.uid());

create policy "Users can read own lessons"
on public.lessons for select
to authenticated
using (owner_id = auth.uid());

create policy "Users can insert own lessons"
on public.lessons for insert
to authenticated
with check (owner_id = auth.uid());

create policy "Users can update own lessons"
on public.lessons for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "Users can delete own lessons"
on public.lessons for delete
to authenticated
using (owner_id = auth.uid());

create policy "Users can read own attendance"
on public.attendance for select
to authenticated
using (owner_id = auth.uid());

create policy "Users can insert own attendance"
on public.attendance for insert
to authenticated
with check (owner_id = auth.uid());

create policy "Users can update own attendance"
on public.attendance for update
to authenticated
using (owner_id = auth.uid())
with check (owner_id = auth.uid());

create policy "Users can delete own attendance"
on public.attendance for delete
to authenticated
using (owner_id = auth.uid());
