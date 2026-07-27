import { AppShell } from "@/components/layout/app-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Mis compras" };
export default function Page() { return <AppShell title="Mis compras"><ManagementPage title="Compras" description="Consulta ordenes, comprobantes, estados, reclamos y calificaciones pendientes como comprador." /></AppShell>; }
