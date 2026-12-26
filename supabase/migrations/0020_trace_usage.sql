-- Cost per tutor reply, and the self-critique flywheel.
-- usage: tokens per harness stage {planner|tutor|checker|audit: {model,input,cache_read,cache_write,output,calls}}
-- (lib/tutor/usage.ts); cost_usd: the reply's total cost from those tokens.
alter table public.tutor_traces add column if not exists usage jsonb;
alter table public.tutor_traces add column if not exists cost_usd numeric(10, 6);

-- Real failures caught by the checker, proposed as eval cases from the harness dashboard.
-- An admin edits and promotes them; `npm run eval:import` appends promoted ones to evals/tutor-cases.json.
create table if not exists public.eval_candidates (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  trace_id bigint not null references public.tutor_traces (id) on delete cascade,
  prompt text not null check (char_length(prompt) between 5 and 4000),
  reference text not null check (char_length(reference) between 1 and 4000),
  subject text not null check (subject in ('math', 'physics', 'chemistry', 'cs')),
  tutor text not null,
  kind text not null check (kind in ('direct', 'guide', 'misconception', 'check')),
  status text not null default 'pending' check (status in ('pending', 'promoted', 'dismissed')),
  unique (trace_id)
);

create index if not exists eval_candidates_status_idx on public.eval_candidates (status, created_at desc);

alter table public.eval_candidates enable row level security;
-- No policies: only the service role (admin pages, import script) reads or writes candidates.
