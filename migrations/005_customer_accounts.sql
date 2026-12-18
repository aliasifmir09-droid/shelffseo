create table if not exists customer_accounts (
  id text primary key,
  email text not null unique,
  password_hash text,
  google_sub text unique,
  name text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists customer_accounts_email_idx
  on customer_accounts (email);
create unique index if not exists customer_accounts_google_sub_uidx
  on customer_accounts (google_sub)
  where google_sub is not null;
