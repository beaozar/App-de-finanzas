-- Finanzas con Milo y Dorito · base de datos para Supabase (Postgres)
-- Pégalo completo en Supabase > SQL Editor > Run. Se puede ejecutar más de una vez.
create table if not exists public.documentos (
  owner       uuid        not null default auth.uid() references auth.users (id) on delete cascade,
  col         text        not null check (length(col) between 1 and 80),
  id          text        not null check (length(id) between 1 and 80),
  data        jsonb       not null check (jsonb_typeof(data) = 'object' and length(data::text) < 1000000),
  borrado     boolean     not null default false,
  actualizado timestamptz not null default now(),
  primary key (owner, col, id)
);

-- Cada persona ve y cambia solo sus filas. Lo decide el servidor con la sesión, no el navegador.
alter table public.documentos enable row level security;
alter table public.documentos force row level security;
drop policy if exists "ver lo propio" on public.documentos;
drop policy if exists "crear lo propio" on public.documentos;
drop policy if exists "cambiar lo propio" on public.documentos;
create policy "ver lo propio"     on public.documentos for select to authenticated using (owner = (select auth.uid()));
create policy "crear lo propio"   on public.documentos for insert to authenticated with check (owner = (select auth.uid()));
create policy "cambiar lo propio" on public.documentos for update to authenticated using (owner = (select auth.uid())) with check (owner = (select auth.uid()));
revoke all on public.documentos from anon, authenticated;
-- Sin permiso de DELETE: borrar solo marca la fila, así siempre se puede recuperar.
grant select, insert, update on public.documentos to authenticated;

-- Une dos objetos campo por campo. Dos celulares pueden anotar a la vez sin pisarse.
create or replace function public.une(a jsonb, b jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select case when jsonb_typeof(a) = 'object' and jsonb_typeof(b) = 'object' then
    coalesce((select jsonb_object_agg(k, case when not b ? k then a -> k when not a ? k then b -> k else public.une(a -> k, b -> k) end)
              from (select jsonb_object_keys(a) as k union select jsonb_object_keys(b)) t), '{}'::jsonb)
  else b end
$$;

-- Guarda en una sola operación. p_modo: 'pone' reemplaza, 'une' mezcla y crea si falta, 'cambia' mezcla y exige que exista.
create or replace function public.guarda(p_col text, p_id text, p_data jsonb, p_modo text default 'une') returns jsonb
language plpgsql security invoker set search_path = '' as $$
declare r jsonb;
begin
  if auth.uid() is null then raise exception 'sin sesion' using errcode = '42501'; end if;
  if p_modo = 'cambia' then
    update public.documentos d set data = public.une(d.data, p_data), actualizado = now()
     where d.owner = auth.uid() and d.col = p_col and d.id = p_id and not d.borrado returning d.data into r;
    if r is null then raise exception 'no existe' using errcode = 'P0002'; end if;
  else
    insert into public.documentos as d (owner, col, id, data) values (auth.uid(), p_col, p_id, p_data)
    on conflict (owner, col, id) do update
      set data = case when p_modo = 'une' and not d.borrado then public.une(d.data, excluded.data) else excluded.data end, borrado = false, actualizado = now()
    returning d.data into r;
  end if;
  return r;
end $$;
revoke all on function public.guarda(text, text, jsonb, text) from public, anon;
grant execute on function public.guarda(text, text, jsonb, text) to authenticated;

-- Cambios en vivo entre dispositivos (también respetan las políticas de arriba)
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime')
     and not exists (select 1 from pg_publication_tables where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'documentos')
  then alter publication supabase_realtime add table public.documentos; end if;
end $$;
