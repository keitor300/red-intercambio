import { sendMessageAction } from "@/app/actions";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Mensajes" };

const conversations = [
  ["Ana Garcia", "Clase de guitarra inicial", "Coordinamos por la tarde?"],
  ["Cooperativa Norte", "Pan integral artesanal", "Tenemos entrega el viernes."],
  ["Martin C.", "Revision electrica", "Te paso disponibilidad."],
] as const;

export default function Page() {
  return (
    <AppShell title="Mensajes">
      <Card className="grid min-h-[620px] overflow-hidden lg:grid-cols-[320px_1fr]">
        <aside className="border-b border-[#edf1fb] bg-[#fbfcff] p-4 lg:border-b-0 lg:border-r">
          <div className="mb-4 rounded-2xl border border-[#dfe7fb] bg-white px-4 py-3 text-sm text-muted">Buscar conversaciones</div>
          <div className="space-y-3">
            {conversations.map(([name, subject, last], index) => (
              <div key={name} className={index === 0 ? "rounded-2xl bg-primary p-4 text-white" : "rounded-2xl bg-white p-4 shadow-sm"}>
                <p className="font-bold">{name}</p>
                <p className={index === 0 ? "mt-1 text-xs text-white/70" : "mt-1 text-xs text-muted"}>{subject}</p>
                <p className={index === 0 ? "mt-3 text-sm text-white/86" : "mt-3 text-sm text-muted"}>{last}</p>
              </div>
            ))}
          </div>
        </aside>
        <section className="flex flex-col">
          <div className="border-b border-[#edf1fb] p-5">
            <h2 className="text-xl font-bold text-navy">Clase de guitarra inicial</h2>
            <p className="mt-1 text-sm text-muted">Conversacion vinculada a una publicacion.</p>
          </div>
          <div className="flex-1 space-y-4 bg-white p-5">
            <div className="max-w-lg rounded-3xl bg-[#f2f6ff] p-4 text-sm leading-6 text-muted">Hola, me interesa coordinar una clase esta semana.</div>
            <div className="ml-auto max-w-lg rounded-3xl bg-primary p-4 text-sm leading-6 text-white">Perfecto, puedo el jueves por la tarde. Si te sirve, avanzamos con el intercambio.</div>
            <div className="max-w-lg rounded-3xl bg-[#f2f6ff] p-4 text-sm leading-6 text-muted">Me sirve. Te confirmo y hacemos la operacion desde la publicacion.</div>
          </div>
          <form action={sendMessageAction} className="grid gap-3 border-t border-[#edf1fb] p-5">
            <input name="conversationId" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" placeholder="UUID de conversacion" />
            <textarea name="body" rows={3} className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" placeholder="Escribi un mensaje" />
            <Button>Enviar mensaje</Button>
          </form>
        </section>
      </Card>
    </AppShell>
  );
}
