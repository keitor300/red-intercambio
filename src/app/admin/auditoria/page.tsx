import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Auditoria" };
export default function Page() { return <AdminShell title="Auditoria"><ManagementPage title="Auditoria administrativa" description="Accion, actor, entidad, datos anteriores/posteriores, IP responsable cuando este disponible y user agent." /></AdminShell>; }
