import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Usuarios" };
export default function Page() { return <AdminShell title="Usuarios"><ManagementPage title="Gestion de usuarios" description="Busqueda, filtros, suspension, bloqueo, reactivacion, roles y trazabilidad administrativa." /></AdminShell>; }
