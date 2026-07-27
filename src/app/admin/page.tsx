import { AdminShell } from "@/components/layout/admin-shell";
import { StatCard } from "@/components/ui/card";
import { ActivityChart, DataList, TopCategories } from "@/components/ui/product";

export const metadata = { title: "Administracion" };
export const robots = { index: false, follow: false };

export default function Page() {
  return (
    <AdminShell title="Dashboard administrativo">
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Creditos en circulacion" value="2.150" helper="saldo comunitario" />
        <StatCard label="Intercambios este mes" value="128" helper="+14% vs mes anterior" />
        <StatCard label="Nuevos usuarios" value="48" helper="7 dias" />
        <StatCard label="Reputacion promedio" value="4.8" helper="sobre 5" />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
        <ActivityChart />
        <TopCategories />
      </div>
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <DataList title="Intercambios activos" items={[
          { title: "Reparacion de computadora", meta: "Orden aceptada", value: "450 CI" },
          { title: "Clase de yoga", meta: "Servicio reservado", value: "350 CI" },
          { title: "Pan artesanal", meta: "Entrega coordinada", value: "320 CI" },
        ]} />
        <DataList title="Usuarios destacados" items={[
          { title: "Ana Garcia", meta: "Comercio verificado", value: "4.9" },
          { title: "Carlos Mendoza", meta: "12 intercambios", value: "4.8" },
          { title: "Maria Lopez", meta: "Alta confianza", value: "4.7" },
        ]} />
        <DataList title="Movimientos recientes" items={[
          { title: "Emision de creditos", meta: "Ajuste admin", value: "+350" },
          { title: "Compra completada", meta: "Orden #RI-108", value: "+320" },
          { title: "Transferencia enviada", meta: "Entre usuarios", value: "-100" },
        ]} />
      </div>
    </AdminShell>
  );
}
