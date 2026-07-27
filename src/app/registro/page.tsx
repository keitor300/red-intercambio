import { signUpAction } from "@/app/actions";
import { SiteHeader } from "@/components/layout/site-header";
import { RegisterForm } from "@/components/forms/auth-forms";
import { Card, Section } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";

export const metadata = { title: "Registrarse" };

export default function RegisterPage() {
  return (
    <>
      <SiteHeader />
      <Section className="max-w-2xl">
        <Card className="p-6">
          <h1 className="text-3xl font-bold text-primary">Crear cuenta</h1>
          <p className="mt-2 text-muted">Completa tus datos iniciales para participar en la comunidad.</p>
          <CreditNotice className="mt-5" />
          <div className="mt-6"><RegisterForm action={signUpAction} /></div>
        </Card>
      </Section>
    </>
  );
}
