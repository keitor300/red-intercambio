import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Ordenes admin" };
export default function Page() { return <AdminShell title="Ordenes"><ManagementPage title="Ordenes" description="Consulta de compras, ventas, estados, disputas y reembolsos." /></AdminShell>; }
