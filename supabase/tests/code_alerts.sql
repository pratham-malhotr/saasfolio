begin;
do $$
begin
  if has_table_privilege('anon', 'public.code_alerts', 'SELECT') or has_table_privilege('authenticated', 'public.code_alerts', 'INSERT')
    or has_table_privilege('anon', 'public.visit_counts', 'SELECT') or has_function_privilege('anon', 'public.add_visit_counts(jsonb)', 'EXECUTE') then
    raise exception 'Visitors must not read alert addresses or write totals directly';
  end if;
  set local role service_role;
  insert into public.code_alerts(email, tool_slug) values ('reader@example.com', 'demo-brand');
  begin
    insert into public.code_alerts(email, tool_slug) values ('reader@example.com', 'demo-brand');
    raise exception 'The same alert was stored twice';
  exception when unique_violation then null;
  end;
  perform public.add_visit_counts('[{"event":"page_view","subject":"/deals","total":2},{"event":"page_view","subject":"/deals","total":1}]');
  perform public.add_visit_counts('[{"event":"page_view","subject":"/deals","total":4}]');
  if (select total from public.visit_counts where event = 'page_view' and subject = '/deals') <> 7 then
    raise exception 'Totals must add up within a batch and across batches';
  end if;
  reset role;
end $$;
rollback;
