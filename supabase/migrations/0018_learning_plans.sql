-- Long-horizon learning path + spaced repetition + weekly progress snapshots.

-- Spaced repetition on the learner model (lib/tutor/srs.ts): memory stability in days and
-- the next review date. Existing rows start at 1 day and are due now.
alter table public.learner_topics add column if not exists stability real not null default 1;
alter table public.learner_topics add column if not exists due_at timestamptz not null default now();
create index if not exists learner_topics_due_idx on public.learner_topics (user_id, due_at);

-- 7-day learning path written by the path planner (lib/tutor/path-planner.ts). One row per
-- generation; the newest row is the current plan. Each day: subject, topic, objective, tutor,
-- and a 5-minute "Daily 5" lesson outline.
create table if not exists public.learning_plans (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  source text not null default 'ai' check (source in ('ai', 'fallback')),
  days jsonb not null check (jsonb_typeof(days) = 'array')
);
create index if not exists learning_plans_user_idx on public.learning_plans (user_id, created_at desc);
alter table public.learning_plans enable row level security;
create policy "learning_plans: read own" on public.learning_plans for select using (auth.uid() = user_id);

-- Weekly progress email: a snapshot of the learner model each week, so the next email can
-- show what changed. Server only.
create table if not exists public.learner_snapshots (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  taken_at timestamptz not null default now(),
  topics jsonb not null default '[]'
);
create index if not exists learner_snapshots_user_idx on public.learner_snapshots (user_id, taken_at desc);
alter table public.learner_snapshots enable row level security;
