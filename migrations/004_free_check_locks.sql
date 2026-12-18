create table if not exists free_check_locks (
  id text primary key,
  email text not null default '',
  ip_hash text not null default '',
  hostname text not null default '',
  locked_until timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists free_check_locks_email_idx
  on free_check_locks (email, locked_until desc);
create index if not exists free_check_locks_ip_idx
  on free_check_locks (ip_hash, locked_until desc);
