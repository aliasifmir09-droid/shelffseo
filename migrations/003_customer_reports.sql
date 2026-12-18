create table if not exists customer_reports (
  id text primary key,
  email text not null,
  website text not null default '',
  hostname text not null default '',
  score integer,
  mode text not null default '',
  source text not null default 'scan',
  summary text not null default '',
  issues_json text not null default '[]',
  ops_case_id text,
  created_at timestamptz not null default now()
);

create index if not exists customer_reports_email_idx
  on customer_reports (email, created_at desc);
create index if not exists customer_reports_hostname_idx
  on customer_reports (hostname);
