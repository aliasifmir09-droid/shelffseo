create table if not exists customer_login_tokens (
  id text primary key,
  email text not null,
  token_hash text not null unique,
  expires_at timestamptz not null,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists customer_login_tokens_email_idx
  on customer_login_tokens (email);

create table if not exists customer_sessions (
  id text primary key,
  email text not null,
  token_hash text not null unique,
  expires_at timestamptz not null,
  created_at timestamptz not null default now()
);

create index if not exists customer_sessions_email_idx
  on customer_sessions (email);
create index if not exists customer_sessions_expires_idx
  on customer_sessions (expires_at);
