-- Learner model: what each user knows, per subject and topic, shared by every tutor.
-- Filled after each tutoring exchange by the fast model (lib/tutor/learner.ts);
-- tutors read the weak topics and recent mistakes into their system prompt.
create table if not exists public.learner_topics (
  user_id uuid not null references auth.users (id) on delete cascade,
  subject text not null check (subject in ('math', 'physics', 'chemistry', 'cs')),
  topic text not null check (char_length(topic) between 2 and 60),
  mastery smallint not null default 50 check (mastery between 0 and 100),
  -- Last few concrete mistakes, newest first.
  mistakes text[] not null default '{}',
  observations integer not null default 0,
  last_practiced timestamptz not null default now(),
  created_at timestamptz not null default now(),
  primary key (user_id, subject, topic)
);

create index if not exists learner_topics_user_idx on public.learner_topics (user_id, last_practiced desc);

alter table public.learner_topics enable row level security;
-- Users can see and reset their own progress; only the server writes it.
create policy "learner_topics: read own" on public.learner_topics for select using (auth.uid() = user_id);
create policy "learner_topics: delete own" on public.learner_topics for delete using (auth.uid() = user_id);
