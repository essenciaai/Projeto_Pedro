begin;

alter table public.respostas enable row level security;
alter table public.respostas alter column created_at set default now();

revoke select, update, delete, truncate on public.respostas from public, anon, authenticated;
grant insert on public.respostas to anon, authenticated;
grant select on public.respostas to authenticated;

create policy "Respostas: permitir leitura aos administradores"
on public.respostas for select to authenticated
using ((select auth.jwt()) -> 'app_metadata' -> 'lead_admin' = 'true'::jsonb);

-- Restrictive policy also applies if an older permissive policy exists.
create policy "Respostas: restringir leitura aos administradores"
on public.respostas as restrictive for select to anon, authenticated
using ((select auth.jwt()) -> 'app_metadata' -> 'lead_admin' = 'true'::jsonb);

create policy "Respostas: permitir envio pelo formulario"
on public.respostas for insert to anon, authenticated
with check (true);

create index if not exists respostas_email_envio_idx
on public.respostas (lower(btrim(email)), created_at);

create function public.validar_nova_resposta()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  normalized_email text := lower(btrim(new.email));
begin
  if new.nome is null or char_length(btrim(new.nome)) not between 1 and 200
    or normalized_email is null or char_length(normalized_email) > 254
    or normalized_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    or new.telefone is null or char_length(btrim(new.telefone)) not between 1 and 40
    or new.tipo is null or new.tipo not in ('empresa', 'profissional')
    or octet_length(to_jsonb(new)::text) > 32768
  then
    raise exception 'Resposta inválida' using errcode = '23514';
  end if;

  -- Serialize submissions for the same email so concurrent sends share the limit.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(normalized_email, 2195582));
  new.created_at := clock_timestamp();

  if (
    select count(*) from public.respostas
    where lower(btrim(email)) = normalized_email
      and created_at >= new.created_at - interval '10 minutes'
  ) >= 3 then
    raise exception 'Limite temporário de envios' using errcode = 'P0001';
  end if;

  return new;
end;
$$;

revoke all on function public.validar_nova_resposta() from public, anon, authenticated;

create trigger validar_nova_resposta
before insert on public.respostas
for each row execute function public.validar_nova_resposta();

commit;
