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
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-navy">Movimiento administrativo de CI</h2>
          <p className="mt-2 text-sm text-muted">Toda emision, debito o ajuste se registra contra el libro contable y la auditoria administrativa.</p>
        </div>
        <form action={adminCreditAction} className="grid gap-4">
          <input type="hidden" name="idempotencyKey" value={crypto.randomUUID()} />
          <label className="grid gap-2 text-sm font-bold text-navy">Usuario<input required name="userId" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" placeholder="UUID del usuario" /></label>
          <label className="grid gap-2 text-sm font-bold text-navy">Operacion<select name="operation" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="admin_credit">Emitir CI</option><option value="admin_debit">Debitar CI</option><option value="adjustment">Ajuste compensatorio</option></select></label>
          <label className="grid gap-2 text-sm font-bold text-navy">Importe<input required name="amountCi" type="number" min="1" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
          <label className="grid gap-2 text-sm font-bold text-navy">Motivo<textarea required name="reason" minLength={10} rows={4} className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
          <Button>Registrar movimiento</Button>
        </form>
      </Card>
    </AdminShell>
  );
}
