create table if not exists ops_cases (
  id text primary key,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  status text not null default 'detected',
  priority text not null default 'normal',
  source text not null default 'contact',
  name text not null default '',
  company text not null default '',
  email text not null default '',
  phone text not null default '',
  website text not null default '',
  city_state text not null default '',
  service text not null default '',
  business_type text not null default '',
  budget text not null default '',
  timeline text not null default '',
  intent text not null default '',
  path text not null default '',
  message text not null default '',
  score integer,
  scan_mode text not null default '',
  issues_json text not null default '[]',
  notes text not null default '',
  last_scan_at timestamptz
);

create index if not exists ops_cases_updated_idx on ops_cases (updated_at desc);
create index if not exists ops_cases_status_idx on ops_cases (status);
