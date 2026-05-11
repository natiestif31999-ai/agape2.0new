-- Supabase PostgreSQL schema for Agape Ethiopia ERP

create extension if not exists "uuid-ossp";

create table if not exists roles (
  id serial primary key,
  name text not null unique,
  description text,
  permissions text[] not null default '{}'
);

create table if not exists users (
  id uuid primary key default uuid_generate_v4(),
  email text not null unique,
  full_name text,
  role text not null default 'Viewer',
  created_at timestamp with time zone default now()
);

create table if not exists beneficiaries (
  id uuid primary key default uuid_generate_v4(),
  full_name text not null,
  gender text not null,
  date_of_birth date not null,
  disability_type text not null,
  phone_number text not null,
  guardian_name text not null,
  region text not null,
  address text not null,
  medical_notes text,
  wheelchair_status text not null default 'Pending',
  registration_date date not null default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists beneficiary_documents (
  id uuid primary key default uuid_generate_v4(),
  beneficiary_id uuid references beneficiaries(id) on delete cascade,
  file_name text not null,
  file_url text not null,
  uploaded_at timestamp with time zone default now()
);

create table if not exists inventory_items (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  category text not null,
  quantity integer not null default 0,
  warehouse_location text not null,
  status text not null default 'Available',
  updated_at timestamp with time zone default now()
);

create table if not exists inventory_logs (
  id uuid primary key default uuid_generate_v4(),
  item_id uuid references inventory_items(id) on delete cascade,
  action text not null,
  amount integer not null,
  notes text,
  created_at timestamp with time zone default now()
);

create table if not exists chat_rooms (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  is_group boolean not null default true,
  created_at timestamp with time zone default now()
);

create table if not exists messages (
  id uuid primary key default uuid_generate_v4(),
  room_id uuid references chat_rooms(id) on delete cascade,
  sender_id uuid references users(id) on delete set null,
  content text not null,
  created_at timestamp with time zone default now()
);

create table if not exists notifications (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  message text not null,
  category text not null default 'info',
  read boolean not null default false,
  created_at timestamp with time zone default now()
);

create table if not exists appointments (
  id uuid primary key default uuid_generate_v4(),
  beneficiary_id uuid references beneficiaries(id) on delete cascade,
  scheduled_at timestamp with time zone not null,
  location text not null,
  status text not null default 'Pending'
);

create table if not exists donations (
  id uuid primary key default uuid_generate_v4(),
  donor_name text not null,
  amount numeric not null,
  category text not null,
  received_at date not null default now()
);

create table if not exists audit_logs (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) on delete set null,
  action text not null,
  resource text not null,
  created_at timestamp with time zone default now()
);

insert into roles (name, description, permissions) values
  ('Super Admin', 'Full access to every area of the ERP platform.', array['manage_users','view_reports','manage_inventory','access_chat','configure_settings']),
  ('Admin', 'Administrative access for operational leadership and reporting.', array['view_reports','manage_inventory','access_chat','configure_settings']),
  ('Inventory Manager', 'Inventory-only access for stock control and distribution.', array['manage_inventory','view_reports']),
  ('Social Worker', 'Beneficiary support access for case and appointment management.', array['view_beneficiaries','manage_appointments']),
  ('Field Staff', 'Field operations access for outreach and distribution.', array['view_beneficiaries','access_chat']),
  ('Volunteer', 'Basic access to support team communications and activity updates.', array['access_chat','view_notifications']),
  ('Viewer', 'Read-only access to dashboard and reports.', array['view_reports','view_notifications']);
