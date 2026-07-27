import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Configuracion" };
export default function Page() { return <AdminShell title="Configuracion"><ManagementPage title="Configuracion" description="Textos legales, parametros de comunidad, publicaciones prohibidas y ajustes generales." /></AdminShell>; }
