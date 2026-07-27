import Link from "next/link";
import { loginAction } from "@/app/actions";
import { SiteHeader } from "@/components/layout/site-header";
import { Card, Section } from "@/components/ui/card";
import { LoginForm } from "@/components/forms/auth-forms";

export const metadata = { title: "Iniciar sesion" };

export default function LoginPage() {
  return (
    <>
      <SiteHeader />
      <Section className="max-w-xl">
        <Card className="p-6">
          <h1 className="text-3xl font-bold text-primary">Iniciar sesion</h1>
          <p className="mt-2 text-muted">Accede a tu perfil, billetera y operaciones.</p>
          <div className="mt-6"><LoginForm action={loginAction} /></div>
          <Link href="/recuperar" className="mt-4 block text-sm font-medium text-primary">Recuperar contrasena</Link>
        </Card>
      </Section>
    </>
  );
}
