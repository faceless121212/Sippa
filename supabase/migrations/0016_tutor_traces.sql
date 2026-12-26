-- Multi-agent tutor traces: one row per tutor reply (planner → tutor → checker),
-- for the admin harness dashboard. Written by the server only; no user access.
create table if not exists public.tutor_traces (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  user_id uuid references auth.users (id) on delete cascade,
  chat_id uuid references public.chats (id) on delete cascade,
  character_id text,
  message_id bigint references public.messages (id) on delete set null,
  -- verified: held back until the checker passed or fixed it; streamed: shown at once.
  mode text not null check (mode in ('verified', 'streamed')),
  plan jsonb,
  tools jsonb not null default '[]',
  verdict text not null check (
    verdict in ('pass', 'revised', 'error', 'skipped', 'audit_pass', 'audit_flagged', 'audit_error')
  ),
  issues jsonb not null default '[]',
  -- The tutor's original draft, kept only when the checker changed or flagged it.
  draft text check (char_length(draft) <= 8000),
  ms_plan integer not null default 0,
  ms_tutor integer not null default 0,
  ms_check integer not null default 0,
  error text
);

create index if not exists tutor_traces_created_idx on public.tutor_traces (created_at desc);

alter table public.tutor_traces enable row level security;
-- No policies: only the service role (server) reads or writes traces.
