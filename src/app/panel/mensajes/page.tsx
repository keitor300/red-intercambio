import { sendMessageAction } from "@/app/actions";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
export const metadata = { title: "Mensajes" };
export default function Page() { return <AppShell title="Mensajes"><Card className="p-5"><p className="text-muted">Conversaciones vinculadas a publicaciones, ordenes o contactos directos. Realtime puede activarse sobre la tabla messages.</p><form action={sendMessageAction} className="mt-5 grid gap-3"><input name="conversationId" className="rounded-md border px-3 py-2" placeholder="UUID de conversacion" /><textarea name="body" rows={3} className="rounded-md border px-3 py-2" placeholder="Mensaje" /><Button>Enviar mensaje</Button></form></Card></AppShell>; }
