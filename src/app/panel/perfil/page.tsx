import { AppShell } from "@/components/layout/app-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Perfil" };
export default function Page() { return <AppShell title="Perfil"><ManagementPage title="Perfil y verificacion" description="Edita datos publicos, biografia, intereses, avatar, ubicacion general y solicitud de verificacion manual." /></AppShell>; }
