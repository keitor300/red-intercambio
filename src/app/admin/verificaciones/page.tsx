import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Verificaciones" };
export default function Page() { return <AdminShell title="Verificaciones"><ManagementPage title="Verificaciones manuales" description="Revision de solicitudes, estado, fecha y aprobacion sin exponer documentos publicamente." /></AdminShell>; }
