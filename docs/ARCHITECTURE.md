# Arquitectura

Red Intercambio es un MVP Next.js App Router con TypeScript estricto, Tailwind CSS, acciones de servidor y Supabase.

Capas principales:

1. Interfaz publica: home, explorador, detalle, paginas legales e informativas.
2. Panel privado: perfil, publicaciones, billetera, transferencias, compras, ventas, mensajes, favoritos, notificaciones y reclamos.
3. Panel admin: usuarios, verificaciones, publicaciones, categorias, ordenes, transacciones, emision/ajustes, reclamos, auditoria y configuracion.
4. Dominio: validaciones Zod, formularios React Hook Form y logica pura de ledger testeada en `src/tests`.
5. Persistencia: Supabase Auth, PostgreSQL, Storage, RLS, vistas `security_invoker` y RPC transaccionales.

Las operaciones sensibles no editan saldos. Compra, transferencia y ajustes administrativos escriben `ledger_transactions` y `ledger_entries`.
