create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  name text,
  is_group boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.participants (
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member',
  primary key (conversation_id, user_id)
);

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.conversations(id) on delete cascade,
  sender_id uuid not null references auth.users(id) on delete cascade,
  content text not null,
  kind text not null default 'text',
  created_at timestamptz not null default now()
);

create table if not exists public.message_status (
  message_id uuid not null references public.messages(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null,
  at timestamptz not null default now(),
  primary key (message_id, user_id)
);

create table if not exists public.read_receipts (
  message_id uuid not null references public.messages(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  read_at timestamptz not null default now(),
  primary key (message_id, user_id)
);

alter publication supabase_realtime add table public.messages;
alter publication supabase_realtime add table public.message_status;

alter table public.conversations enable row level security;
alter table public.participants enable row level security;
alter table public.messages enable row level security;
alter table public.message_status enable row level security;
alter table public.read_receipts enable row level security;

create policy "participants read own" on public.participants
  for select using (auth.uid() = user_id);

create policy "participants manage own" on public.participants
  for all using (auth.uid() = user_id);

create policy "conversations read joined" on public.conversations
  for select using (exists (
    select 1 from public.participants p where p.conversation_id = conversations.id and p.user_id = auth.uid()
  ));

create policy "messages read in conversation" on public.messages
  for select using (exists (
    select 1 from public.participants p where p.conversation_id = messages.conversation_id and p.user_id = auth.uid()
  ));

create policy "messages insert own" on public.messages
  for insert with check (sender_id = auth.uid());

create policy "status read for conversation" on public.message_status
  for select using (exists (
    select 1 from public.messages m
    join public.participants p on p.conversation_id = m.conversation_id
    where m.id = message_status.message_id and p.user_id = auth.uid()
  ));

create policy "status upsert own" on public.message_status
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

create policy "read receipts upsert own" on public.read_receipts
  for all using (user_id = auth.uid()) with check (user_id = auth.uid());

