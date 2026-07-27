import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Reclamos admin" };
export default function Page() { return <AdminShell title="Reclamos"><ManagementPage title="Reclamos y denuncias" description="Asignacion de responsables, prioridad, estados, respuestas y resoluciones." /></AdminShell>; }
