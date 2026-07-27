import { resetPasswordAction } from "@/app/actions";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import { Card, Section } from "@/components/ui/card";

export const metadata = { title: "Recuperar contrasena" };

export default function RecoverPage() {
  return (
    <>
      <SiteHeader />
      <Section className="max-w-xl">
        <Card className="p-8">
          <h1 className="text-3xl font-bold text-navy">Recuperar contrasena</h1>
          <form action={resetPasswordAction} className="mt-6 grid gap-4">
            <label className="grid gap-2 text-sm font-bold text-navy">Correo<input required type="email" name="email" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
            <Button>Enviar enlace</Button>
          </form>
        </Card>
      </Section>
    </>
  );
}
