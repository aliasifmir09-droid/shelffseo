create table if not exists login_locks (
  scope text not null,
  lock_key text not null,
  failures integer not null default 0,
  locked_until timestamptz,
  updated_at timestamptz not null default now(),
  primary key (scope, lock_key)
);
