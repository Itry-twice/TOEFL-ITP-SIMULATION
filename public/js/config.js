// Configuración de la base de datos gratuita (Supabase).
//
// PASOS (una sola vez):
// 1) Crea una cuenta y un proyecto gratis en https://supabase.com
// 2) Dentro del proyecto, abre "SQL Editor" y pega el SQL que está abajo
//    (o usa "Table Editor" para crear la tabla "attempts").
// 3) Ve a "Project Settings > API" y copia la "Project URL" y la "anon public" key.
// 4) Pégalas aquí abajo y vuelve a desplegar en Vercel.
//
// Mientras estén vacías, la app sigue funcionando con almacenamiento local
// (el historial se guarda solo en tu navegador).

window.APP_CONFIG = {
  supabaseUrl: '',   // ej. https://xxxxxxxxxxxx.supabase.co
  supabaseKey: '',   // ej. eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
};

/*
-- SQL para crear la tabla en Supabase (SQL Editor):

create table if not exists public.attempts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  mode text default 'full',
  total int,
  listening int,
  structure int,
  reading int,
  correct int,
  wrong int,
  correct_listening int,
  wrong_listening int,
  correct_structure int,
  wrong_structure int,
  correct_reading int,
  wrong_reading int,
  date timestamptz default now()
);

alter table public.attempts enable row level security;

create policy "public_read" on public.attempts for select using (true);
create policy "public_insert" on public.attempts for insert with check (true);
*/
