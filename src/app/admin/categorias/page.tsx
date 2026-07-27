import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Categorias admin" };
export default function Page() { return <AdminShell title="Categorias"><ManagementPage title="Categorias" description="Alta, edicion, ordenamiento y activacion de categorias y subcategorias." /></AdminShell>; }
