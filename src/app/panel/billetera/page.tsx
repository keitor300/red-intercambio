import { AppShell } from "@/components/layout/app-shell";
import { Card } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";

export const metadata = { title: "Mi billetera" };
export default function Page() {
  return (
    <AppShell title="Mi billetera">
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="p-5"><p className="text-sm text-muted">Saldo disponible</p><p className="text-4xl font-bold text-primary">0 CI</p></Card>
        <Card className="p-5"><p className="text-sm text-muted">Ingresos del mes</p><p className="text-4xl font-bold text-positive">0 CI</p></Card>
        <Card className="p-5"><p className="text-sm text-muted">Gastos del mes</p><p className="text-4xl font-bold text-[#b42318]">0 CI</p></Card>
      </div>
      <Card className="mt-6 p-5"><h2 className="text-xl font-bold">Ultimos movimientos</h2><p className="mt-3 text-muted">Cuando Supabase este configurado, esta seccion consulta ledger_entries protegidas por RLS.</p></Card>
      <CreditNotice className="mt-6" />
    </AppShell>
  );
}
