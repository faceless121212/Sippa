-- Mistake notebook (lib/tutor/mistakes.ts): every mistake a learner makes, with the right
-- method, brought back as a short review quiz on a spaced schedule until they get it right
-- three times in a row. Written by the server (service role); learners read their own and
-- can mark one as understood.
create table if not exists public.mistakes (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  created_at timestamptz not null default now(),
  subject text not null check (subject in ('math', 'physics', 'chemistry', 'cs')),
  topic text not null check (char_length(topic) between 1 and 80),
  question text not null check (char_length(question) between 1 and 2000),
  wrong text check (wrong is null or char_length(wrong) <= 1000),
  correct text not null check (char_length(correct) between 1 and 2000),
  source text not null check (source in ('checker', 'quiz', 'homework', 'placement', 'exam')),
  chat_id uuid references public.chats (id) on delete set null,
  stability real not null default 1,
  due_at timestamptz not null default (now() + interval '1 day'),
  reviews int not null default 0,
  -- Correct reviews in a row; three resolves the mistake.
  streak int not null default 0,
  resolved_at timestamptz
);
create index if not exists mistakes_user_due_idx on public.mistakes (user_id, resolved_at, due_at);

alter table public.mistakes enable row level security;
drop policy if exists "mistakes: read own" on public.mistakes;
create policy "mistakes: read own" on public.mistakes for select using (auth.uid() = user_id);
drop policy if exists "mistakes: update own" on public.mistakes;
create policy "mistakes: update own" on public.mistakes
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
