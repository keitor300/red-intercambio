import { reportAction } from "@/app/actions";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
export const metadata = { title: "Reclamos" };
export default function Page() { return <AppShell title="Reclamos"><Card className="p-5"><p className="text-muted">Abre reclamos o disputas sobre usuarios, publicaciones, mensajes u ordenes.</p><form action={reportAction} className="mt-5 grid gap-3"><select name="entityType" className="rounded-md border px-3 py-2"><option value="order">Orden</option><option value="listing">Publicacion</option><option value="user">Usuario</option><option value="message">Mensaje</option></select><input name="entityId" className="rounded-md border px-3 py-2" placeholder="UUID de entidad" /><input name="reason" className="rounded-md border px-3 py-2" placeholder="Motivo" /><textarea name="description" rows={4} className="rounded-md border px-3 py-2" placeholder="Descripcion" /><Button>Abrir reclamo</Button></form></Card></AppShell>; }
