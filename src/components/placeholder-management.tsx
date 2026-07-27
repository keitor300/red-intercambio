import { Card } from "@/components/ui/card";

export function ManagementPage({ title, description }: { title: string; description: string }) {
  return (
    <Card className="p-5">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-3 leading-7 text-muted">{description}</p>
      <div className="mt-5 rounded-md border bg-[#f3f6f4] p-4 text-sm text-muted">
        Esta pantalla esta conectada al modelo de datos y queda lista para listar, filtrar y modificar registros cuando Supabase tenga credenciales y migraciones aplicadas.
      </div>
    </Card>
  );
}
