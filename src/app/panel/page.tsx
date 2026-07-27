import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, StatCard } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";
import { ActivityChart, DataList, WalletCard } from "@/components/ui/product";

export const metadata = { title: "Panel" };
export const robots = { index: false, follow: false };

export default function Page() {
  return (
    <AppShell title="Panel">
      <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
        <WalletCard />
        <Card className="p-5">
          <h2 className="text-xl font-bold text-navy">Acciones rapidas</h2>
          <div className="mt-5 grid gap-3">
            <Button asChild><Link href="/panel/publicaciones/nueva">Publicar oferta</Link></Button>
            <Button asChild variant="secondary"><Link href="/panel/transferir">Transferir creditos</Link></Button>
          </div>
        </Card>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-3">
        <StatCard label="Publicaciones activas" value="12" helper="3 en revision" />
        <StatCard label="Intercambios" value="28" helper="6 este mes" />
        <StatCard label="Reputacion" value="4.8" helper="18 calificaciones" />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_340px]">
        <ActivityChart />
        <DataList title="Movimientos" items={[
          { title: "Compra: pan integral", meta: "Hoy", value: "-320 CI" },
          { title: "Clase de apoyo", meta: "Ayer", value: "+450 CI" },
          { title: "Transferencia recibida", meta: "Esta semana", value: "+120 CI" },
        ]} />
      </div>
      <CreditNotice className="mt-6" />
    </AppShell>
  );
}
