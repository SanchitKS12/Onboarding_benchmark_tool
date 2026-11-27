-- Run in the Supabase SQL editor.
create table categories (id text primary key, label text not null, blurb text, position int default 0);
create table scoring_rules (id text primary key, label text not null, tip text not null, position int default 0);
create table questions (
  id text primary key,
  category_id text references categories(id) on delete cascade,
  dimension_id text references scoring_rules(id),
  label text not null,
  type text check (type in ('rating','number','yesno')),
  good_when text,
  invert boolean default false,
  position int default 0
);
create table apps (id serial primary key, category_id text references categories(id) on delete cascade, name text not null);
create table audits (
  id uuid primary key default gen_random_uuid(),
  category_id text references categories(id),
  app_a text not null,
  app_b text not null,
  created_at timestamptz default now()
);
create table answers (
  audit_id uuid references audits(id) on delete cascade,
  side text check (side in ('a','b')),
  question_id text references questions(id),
  value text not null,
  primary key (audit_id, side, question_id)
);
create table results (
  audit_id uuid primary key references audits(id) on delete cascade,
  scores_a jsonb not null,
  scores_b jsonb not null,
  winner text,
  headline text
);
create table screenshots (
  id uuid primary key default gen_random_uuid(),
  audit_id uuid references audits(id) on delete cascade,
  side text check (side in ('a','b')),
  storage_path text not null
);

-- Row level security: config is read-only for everyone.
alter table categories enable row level security;
alter table scoring_rules enable row level security;
alter table questions enable row level security;
alter table apps enable row level security;
create policy "read categories" on categories for select using (true);
create policy "read scoring_rules" on scoring_rules for select using (true);
create policy "read questions" on questions for select using (true);
create policy "read apps" on apps for select using (true);

-- Audit tables are open for the demo. When you add a users table and auth,
-- add a user_id column to audits and restrict these policies to auth.uid().
alter table audits enable row level security;
alter table answers enable row level security;
alter table results enable row level security;
alter table screenshots enable row level security;
create policy "demo all audits" on audits for all using (true) with check (true);
create policy "demo all answers" on answers for all using (true) with check (true);
create policy "demo all results" on results for all using (true) with check (true);
create policy "demo all screenshots" on screenshots for all using (true) with check (true);
