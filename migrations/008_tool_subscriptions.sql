create table if not exists customer_tool_subscriptions (
  email text primary key,
  website text not null,
  hostname text not null,
  status text not null,
  requested_at timestamptz not null default now(),
  activated_at timestamptz
);

create index if not exists customer_tool_subscriptions_status_idx
  on customer_tool_subscriptions (status, requested_at desc);

create table if not exists customer_tool_results (
  email text not null,
  slug text not null,
  website text not null,
  source text not null,
  payload_json text not null,
  updated_at timestamptz not null default now(),
  primary key (email, slug)
);

create index if not exists customer_tool_results_email_idx
  on customer_tool_results (email, updated_at desc);
