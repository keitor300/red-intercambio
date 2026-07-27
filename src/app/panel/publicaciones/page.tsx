import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card, StatCard } from "@/components/ui/card";
import { DataList } from "@/components/ui/product";
export const metadata = { title: "Mis publicaciones" };
export default function Page() {
  return (
    <AppShell title="Mis publicaciones">
      <div className="grid gap-5 md:grid-cols-3">
        <StatCard label="Activas" value="8" helper="visibles en explorar" />
        <StatCard label="En revision" value="3" helper="pendientes de moderacion" />
        <StatCard label="Pausadas" value="1" helper="pueden reactivarse" />
      </div>
      <Card className="mt-6 p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-navy">Centro de publicaciones</h2>
            <p className="mt-1 text-sm text-muted">Administra borradores, revision, activas, pausadas y archivadas con una vista clara.</p>
          </div>
          <Button asChild><Link href="/panel/publicaciones/nueva">Nueva publicacion</Link></Button>
        </div>
      </Card>
      <DataList className="mt-6" title="Publicaciones recientes" items={[
        { title: "Clase de guitarra inicial", meta: "Servicio activo", value: "450 CI" },
        { title: "Pan integral artesanal", meta: "Producto activo", value: "320 CI" },
        { title: "Revision electrica", meta: "En revision", value: "1250 CI" },
      ]} />
    </AppShell>
  );
}
