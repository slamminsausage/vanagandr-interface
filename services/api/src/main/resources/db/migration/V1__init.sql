create table if not exists users (
  id uuid primary key,
  display_name text not null,
  role text not null default 'player',
  email text,
  created_at timestamptz not null default now()
);

create table if not exists ships (
  id uuid primary key,
  name text not null,
  class text not null,
  theme jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists characters (
  id uuid primary key,
  owner_user_id uuid references users(id),
  name text not null,
  stats jsonb not null,
  hp int not null default 0,
  stress int not null default 0,
  skills jsonb not null default '[]'::jsonb,
  inventory jsonb not null default '[]'::jsonb,
  credits int not null default 0,
  notes_private text,
  updated_at timestamptz not null default now()
);
