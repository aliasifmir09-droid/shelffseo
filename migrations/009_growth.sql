create table if not exists customer_growth_sites (
  email text primary key,
  website text not null,
  hostname text not null,
  connected_at timestamptz not null default now(),
  last_scan_at timestamptz,
  last_score integer
);

create table if not exists customer_growth_scans (
  id text primary key,
  email text not null,
  website text not null,
  score integer,
  summary text not null default '',
  issues_json text not null default '[]',
  created_at timestamptz not null default now()
);

create index if not exists customer_growth_scans_email_idx
  on customer_growth_scans (email, created_at desc);

create table if not exists customer_growth_fixes (
  email text not null,
  issue_id text not null,
  title text not null,
  detail text not null default '',
  severity text not null default 'medium',
  fix_text text not null default '',
  status text not null default 'found',
  first_seen_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (email, issue_id)
);

create index if not exists customer_growth_fixes_email_idx
  on customer_growth_fixes (email, status);
