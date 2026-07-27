# Base de datos

La migracion principal esta en `supabase/migrations/202607270001_initial_schema.sql`.

Incluye tablas para perfiles, roles, verificaciones, categorias, publicaciones, imagenes, favoritos, billeteras, ledger, ordenes, conversaciones, mensajes, calificaciones, notificaciones, reclamos, disputas, auditoria y configuracion.

RPC sensibles:

- `rpc_purchase_listing`: valida usuario, publicacion activa, stock, compra no propia, saldo suficiente, idempotencia, descuenta stock, crea orden, ledger y notificaciones.
- `rpc_transfer_credits`: valida saldo, destinatario distinto, importe positivo e idempotencia.
- `rpc_admin_credit_adjustment`: solo admin, registra emision/debito/ajuste contra cuenta del sistema.

Vistas:

- `wallet_balances`: saldo calculado desde movimientos.
- `listing_cards`: datos publicos para explorador.
