import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/card";

export function ManagementPage({ title, description }: { title: string; description: string }) {
  const rows = [
    ["Revision pendiente", "Alta prioridad", "Hoy"],
    ["Operacion registrada", "Seguimiento", "Ayer"],
    ["Actualizacion requerida", "Equipo admin", "Esta semana"],
  ];

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#edf1fb] p-6">
        <div>
          <Badge>Gestion</Badge>
          <h2 className="mt-3 text-2xl font-bold text-navy">{title}</h2>
          <p className="mt-2 max-w-3xl leading-7 text-muted">{description}</p>
        </div>
        <div className="rounded-2xl bg-[#f2f6ff] px-4 py-3 text-sm font-bold text-primary">Vista operativa</div>
      </div>
      <div className="grid gap-4 p-5 md:grid-cols-3">
        {["Pendientes", "Activos", "Resueltos"].map((label, index) => (
          <div key={label} className="rounded-2xl border border-[#edf1fb] bg-[#fbfcff] p-4">
            <p className="text-sm font-medium text-muted">{label}</p>
            <p className="mt-2 text-2xl font-bold text-navy">{[8, 24, 136][index]}</p>
          </div>
        ))}
      </div>
      <div className="border-t border-[#edf1fb] p-5">
        <div className="mb-4 flex flex-wrap gap-2">
          {["Todos", "Pendientes", "Activos", "Archivados"].map((filter, index) => (
            <span key={filter} className={index === 0 ? "rounded-full bg-primary px-3 py-2 text-xs font-bold text-white" : "rounded-full bg-[#f2f6ff] px-3 py-2 text-xs font-bold text-muted"}>{filter}</span>
          ))}
        </div>
        <div className="overflow-hidden rounded-2xl border border-[#edf1fb]">
          {rows.map(([name, status, date]) => (
            <div key={name} className="grid gap-3 border-b border-[#edf1fb] bg-white p-4 text-sm last:border-b-0 sm:grid-cols-[1fr_150px_120px]">
              <p className="font-bold text-navy">{name}</p>
              <p className="text-muted">{status}</p>
              <p className="text-muted">{date}</p>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
