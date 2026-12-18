alter table customer_reports
  add column if not exists details_json text not null default '{}';
