import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Publicaciones admin" };
export default function Page() { return <AdminShell title="Publicaciones"><ManagementPage title="Moderacion de publicaciones" description="Aprobar, rechazar, ocultar, pausar o archivar contenido reportado." /></AdminShell>; }
