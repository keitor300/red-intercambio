import { AppShell } from "@/components/layout/app-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Favoritos" };
export default function Page() { return <AppShell title="Favoritos"><ManagementPage title="Favoritos" description="Acceso rapido a publicaciones guardadas por el usuario autenticado." /></AppShell>; }
