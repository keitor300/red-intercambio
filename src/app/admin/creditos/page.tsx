import { adminCreditAction } from "@/app/actions";
import { AdminShell } from "@/components/layout/admin-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Emision y ajustes" };
export const robots = { index: false, follow: false };

export default function Page() {
  return (
    <AdminShell title="Emision y ajustes">
      <Card className="p-5">
        <form action={adminCreditAction} className="grid gap-4">
          <input type="hidden" name="idempotencyKey" value={crypto.randomUUID()} />
          <label className="grid gap-1 text-sm font-medium">Usuario<input required name="userId" className="rounded-md border px-3 py-2" placeholder="UUID del usuario" /></label>
          <label className="grid gap-1 text-sm font-medium">Operacion<select name="operation" className="rounded-md border px-3 py-2"><option value="admin_credit">Emitir CI</option><option value="admin_debit">Debitar CI</option><option value="adjustment">Ajuste compensatorio</option></select></label>
          <label className="grid gap-1 text-sm font-medium">Importe<input required name="amountCi" type="number" min="1" className="rounded-md border px-3 py-2" /></label>
          <label className="grid gap-1 text-sm font-medium">Motivo<textarea required name="reason" minLength={10} rows={4} className="rounded-md border px-3 py-2" /></label>
          <Button>Registrar movimiento</Button>
        </form>
      </Card>
    </AdminShell>
  );
}
