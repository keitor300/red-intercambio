# Red Intercambio

MVP de plataforma comunitaria para publicar productos y servicios e intercambiarlos con Creditos de Intercambio internos.

Aviso: los CI no son dinero, no son criptomonedas, no se retiran y solo se usan dentro de la comunidad.

## Stack

- Next.js App Router, TypeScript estricto y Tailwind CSS.
- Supabase Auth, PostgreSQL, Storage, RLS y RPC.
- Zod, React Hook Form, Lucide Icons y componentes estilo shadcn.
- Vitest para logica critica.

## Instalacion

```bash
npm install
copy .env.example .env.local
npm run dev
```

## Variables

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_APP_URL=http://localhost:3000
ADMIN_EMAIL=
```

`SUPABASE_SERVICE_ROLE_KEY` es solo servidor. No debe exponerse en el navegador.

## Supabase

1. Crear proyecto en Supabase.
2. Copiar URL y anon key a `.env.local`.
3. Aplicar migraciones:

```bash
supabase link --project-ref <project-ref>
supabase db push
```

Si no usas CLI, ejecutar `supabase/migrations/202607270001_initial_schema.sql` desde SQL Editor.

## Primer administrador

1. Registrar un usuario desde `/registro`.
2. En Supabase SQL Editor, ejecutar:

```sql
insert into public.user_roles(user_id, role)
select id, 'admin'::public.app_role
from public.profiles
where display_name = '<nombre visible>'
on conflict do nothing;
```

Tambien se puede buscar por email uniendo con `auth.users` desde SQL Editor.

## Scripts

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Deploy Vercel

Si se publica desde el repositorio padre, configurar el root directory en Vercel como:

```text
red-intercambio-scaffold
```

Variables requeridas en Vercel: las mismas de `.env.example`.

## Limitaciones MVP

- La acreditacion al vendedor ocurre al comprar. El escrow queda en roadmap.
- Las pantallas secundarias de administracion estan estructuradas y protegidas, con tablas/RLS/RPC listas para conectarlas a listados paginados.
- La carga de imagenes tiene tablas y Storage preparado; falta UI de subida con validacion avanzada.

Ver detalles en `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/SECURITY.md`, `docs/ROADMAP.md` y `docs/LEGAL-NOTES.md`.
