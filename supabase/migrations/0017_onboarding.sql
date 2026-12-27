-- Onboarding goal + adaptive placement result (lib/placement). Written by the server
-- (service role) after the placement test; users can read their own profile as before.
alter table public.profiles add column if not exists goal text
  check (goal is null or goal in ('exam', 'course', 'curious'));
alter table public.profiles add column if not exists exam text
  check (exam is null or exam in ('sat', 'ap', 'gcse', 'a-level', 'university', 'other'));
alter table public.profiles add column if not exists main_subject text
  check (main_subject is null or main_subject in ('math', 'physics', 'chemistry', 'cs'));
-- IRT ability estimate (θ, roughly −4…4) from the last placement test.
alter table public.profiles add column if not exists placement_theta real
  check (placement_theta is null or placement_theta between -4 and 4);
alter table public.profiles add column if not exists placed_at timestamptz;
