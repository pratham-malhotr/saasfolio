-- One email when a brand gets a code, and daily totals that hold no visitor data.
create table public.code_alerts (
  id uuid primary key default gen_random_uuid(),
  email text not null check (char_length(email) between 3 and 254 and email = lower(email)),
  tool_slug text not null check (tool_slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(tool_slug) <= 120),
  created_at timestamptz not null default now(),
  confirmed_at timestamptz,
  sending_at timestamptz,
  unique (email, tool_slug)
);
alter table public.code_alerts enable row level security;
revoke all on public.code_alerts from public, anon, authenticated;
grant all on public.code_alerts to service_role;

create table public.visit_counts (
  day date not null,
  event text not null check (event in ('page_view', 'code_copy', 'offer_click')),
  subject text not null check (char_length(subject) between 1 and 160),
  total bigint not null check (total > 0),
  primary key (day, event, subject)
);
alter table public.visit_counts enable row level security;
revoke all on public.visit_counts from public, anon, authenticated;
grant all on public.visit_counts to service_role;

-- Adds a batch of totals: [{"event":"page_view","subject":"/deals","total":3}]
create function public.add_visit_counts(batch jsonb) returns void
language sql security invoker set search_path = '' as $$
  insert into public.visit_counts (day, event, subject, total)
  select (now() at time zone 'utc')::date, item->>'event', item->>'subject', sum((item->>'total')::bigint)
  from jsonb_array_elements(batch) as item group by 2, 3
  on conflict (day, event, subject) do update set total = public.visit_counts.total + excluded.total;
$$;
revoke all on function public.add_visit_counts(jsonb) from public, anon, authenticated;
grant execute on function public.add_visit_counts(jsonb) to service_role;

notify pgrst, 'reload schema';
