-- Timed practice papers (lib/exam). The paper column holds the questions WITH the answer key and
-- mark schemes, so rows are written and read only by the server (service role); the browser gets a
-- stripped copy until the attempt is submitted. Deliberately no select policy: a "read own" policy
-- would let a student fetch the answer key of an open paper straight from the REST API.
create table if not exists public.exam_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  exam text not null check (char_length(exam) between 2 and 40),
  created_at timestamptz not null default now(),
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  time_limit_s integer not null check (time_limit_s between 60 and 14400),
  paper jsonb not null check (jsonb_typeof(paper) = 'object' and pg_column_size(paper) <= 262144),
  answers jsonb check (answers is null or pg_column_size(answers) <= 131072),
  result jsonb check (result is null or pg_column_size(result) <= 262144),
  score real check (score is null or score between 0 and 100),
  grade text check (grade is null or char_length(grade) <= 4)
);

create index if not exists exam_attempts_user_idx on public.exam_attempts (user_id, created_at desc);

alter table public.exam_attempts enable row level security;
-- No policies: only the service role reads or writes attempts.
