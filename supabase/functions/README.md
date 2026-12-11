# Supabase Edge Functions

Function folders contain HTTP 501 scaffolds for MoMo payment creation and IPN handling, low-stock alerts, and new-order notifications. The `notification_outbox` table now records pending events; replace the stubs with a worker that claims rows, delivers them, and updates status with idempotency before deployment.
