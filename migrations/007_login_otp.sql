create table if not exists customer_login_otps (
  id text primary key,
  email text not null,
  code_hash text not null,
  expires_at timestamptz not null,
  attempts integer not null default 0,
  used_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists customer_login_otps_email_idx
  on customer_login_otps (email, created_at desc);
