import { AppShell } from "@/components/layout/app-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Notificaciones" };
export default function Page() { return <AppShell title="Notificaciones"><ManagementPage title="Notificaciones" description="Compras, ventas, transferencias, mensajes, moderacion, reclamos y avisos administrativos." /></AppShell>; }
