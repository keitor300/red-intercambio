import { AppShell } from "@/components/layout/app-shell";
import { Card, StatCard } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";
import { WalletCard } from "@/components/ui/product";

export const metadata = { title: "Mi billetera" };
export default function Page() {
  return (
    <AppShell title="Mi billetera">
      <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
        <WalletCard balance={2150} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
          <StatCard label="Ingresos del mes" value="1.280 CI" helper="ventas y transferencias" />
          <StatCard label="Gastos del mes" value="620 CI" helper="compras y envios" />
        </div>
      </div>
      <Card className="mt-6 overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#edf1fb] p-5">
          <div>
            <h2 className="text-xl font-bold text-navy">Ultimos movimientos</h2>
            <p className="mt-1 text-sm text-muted">Historial visual conectado al modelo de ledger de la plataforma.</p>
          </div>
          <div className="flex gap-2 text-xs font-bold text-muted">
            <span className="rounded-full bg-[#f2f6ff] px-3 py-2">Todos</span>
            <span className="rounded-full bg-[#f2f6ff] px-3 py-2">Ingresos</span>
            <span className="rounded-full bg-[#f2f6ff] px-3 py-2">Gastos</span>
          </div>
        </div>
        <div className="divide-y divide-[#edf1fb]">
          {[
            ["Compra realizada", "Pan integral artesanal", "-320 CI", "Hoy"],
            ["Venta recibida", "Clase de guitarra inicial", "+450 CI", "Ayer"],
            ["Transferencia", "Aporte comunitario", "+120 CI", "22 Jul"],
          ].map(([type, concept, amount, date]) => (
            <div key={concept} className="grid gap-3 p-5 text-sm sm:grid-cols-[1fr_120px_90px]">
              <div>
                <p className="font-bold text-navy">{type}</p>
                <p className="text-muted">{concept}</p>
              </div>
              <p className={amount.startsWith("+") ? "font-bold text-positive" : "font-bold text-danger"}>{amount}</p>
              <p className="text-muted">{date}</p>
            </div>
          ))}
        </div>
      </Card>
      <CreditNotice className="mt-6" />
    </AppShell>
  );
}
