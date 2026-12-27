-- Graphs and quiz cards a tutor showed with a reply (plot_function / make_quiz tool output),
-- saved on the assistant message so they survive a reload. Small JSON: at most a few cards of
-- ~81 sampled points or one multiple-choice question each.
alter table public.messages add column if not exists cards jsonb
  check (cards is null or (jsonb_typeof(cards) = 'array' and pg_column_size(cards) <= 65536));
