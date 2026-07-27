# Seguridad

- RLS activo en todas las tablas publicas.
- Politicas con `TO authenticated` o `TO anon` y predicados de propiedad.
- Roles en `user_roles`, no en `raw_user_meta_data`.
- El service role solo debe existir en servidor y nunca en variables `NEXT_PUBLIC_`.
- RPC con idempotencia y validaciones transaccionales.
- Vistas creadas con `security_invoker = true`.
- Cabeceras de seguridad configuradas en `next.config.ts`.
- Rutas `/panel` y `/admin` protegidas por middleware cuando Supabase esta configurado.

Limitacion del MVP: rate limiting queda documentado para reforzar con Vercel/Upstash o Edge Config si el trafico lo requiere.
