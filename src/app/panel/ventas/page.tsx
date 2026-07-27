import { AppShell } from "@/components/layout/app-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Mis ventas" };
export default function Page() { return <AppShell title="Mis ventas"><ManagementPage title="Ventas" description="Gestiona pedidos recibidos, cambios de estado, conversaciones y calificaciones como vendedor." /></AppShell>; }
