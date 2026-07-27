import { AdminShell } from "@/components/layout/admin-shell";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Administracion" };
export const robots = { index: false, follow: false };

export default function Page() {
  const metrics = ["Usuarios totales", "Usuarios activos", "Publicaciones activas", "Intercambios completados", "CI movilizados", "Reclamos abiertos"];
  return (
    <AdminShell title="Dashboard administrativo">
      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => <Card key={metric} className="p-5"><p className="text-sm text-muted">{metric}</p><p className="text-3xl font-bold text-primary">0</p></Card>)}
      </div>
    </AdminShell>
  );
}
