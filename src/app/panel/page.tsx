import Link from "next/link";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";

export const metadata = { title: "Panel" };
export const robots = { index: false, follow: false };

export default function Page() {
  return (
    <AppShell title="Panel">
      <div className="grid gap-5 md:grid-cols-3">
        <Card className="p-5"><p className="text-sm text-muted">Saldo</p><p className="text-3xl font-bold text-primary">0 CI</p></Card>
        <Card className="p-5"><p className="text-sm text-muted">Publicaciones activas</p><p className="text-3xl font-bold text-primary">0</p></Card>
        <Card className="p-5"><p className="text-sm text-muted">Reclamos abiertos</p><p className="text-3xl font-bold text-primary">0</p></Card>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card className="p-5"><h2 className="text-xl font-bold">Onboarding</h2><ol className="mt-3 list-decimal pl-5 text-muted"><li>Completar perfil.</li><li>Elegir intereses.</li><li>Entender CI.</li><li>Publicar o explorar.</li></ol></Card>
        <Card className="p-5"><h2 className="text-xl font-bold">Acciones rapidas</h2><div className="mt-4 flex flex-wrap gap-3"><Button asChild><Link href="/panel/publicaciones/nueva">Publicar</Link></Button><Button asChild variant="secondary"><Link href="/panel/transferir">Transferir</Link></Button></div></Card>
      </div>
      <CreditNotice className="mt-6" />
    </AppShell>
  );
}
