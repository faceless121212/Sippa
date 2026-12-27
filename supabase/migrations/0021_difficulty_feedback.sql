-- "Too easy / too hard" taps on tutor replies. The lesson planner reads the last
-- few per user (lib/tutor/difficulty.ts) to pitch the next explanation.
create table if not exists public.difficulty_feedback (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  chat_id uuid not null references public.chats (id) on delete cascade,
  message_id bigint not null references public.messages (id) on delete cascade,
  level text not null check (level in ('easy', 'hard')),
  created_at timestamptz not null default now(),
  -- One rating per reply per user; tapping again changes it.
  unique (user_id, message_id)
);

create index if not exists difficulty_feedback_user_idx on public.difficulty_feedback (user_id, created_at desc);

alter table public.difficulty_feedback enable row level security;
create policy "difficulty_feedback: read own" on public.difficulty_feedback
  for select using (auth.uid() = user_id);
create policy "difficulty_feedback: insert own" on public.difficulty_feedback
  for insert with check (auth.uid() = user_id);
create policy "difficulty_feedback: update own" on public.difficulty_feedback
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
