"use client";

import { useId } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <Button disabled={pending} className="w-full">{pending ? "Procesando..." : children}</Button>;
}

export function LoginForm({ action }: { action: (formData: FormData) => void | Promise<void> }) {
  return (
    <form action={action} className="grid gap-4">
      <label className="grid gap-1 text-sm font-medium">Correo<input required name="email" type="email" className="rounded-md border px-3 py-2" /></label>
      <label className="grid gap-1 text-sm font-medium">Contrasena<input required name="password" type="password" className="rounded-md border px-3 py-2" /></label>
      <SubmitButton>Ingresar</SubmitButton>
    </form>
  );
}

export function RegisterForm({ action }: { action: (formData: FormData) => void | Promise<void> }) {
  const termsId = useId();
  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">Nombre<input required name="firstName" className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-1 text-sm font-medium">Apellido<input required name="lastName" className="rounded-md border px-3 py-2" /></label>
      </div>
      <label className="grid gap-1 text-sm font-medium">Nombre visible<input required name="displayName" className="rounded-md border px-3 py-2" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">Provincia<input required name="province" className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-1 text-sm font-medium">Localidad<input required name="city" className="rounded-md border px-3 py-2" /></label>
      </div>
      <label className="grid gap-1 text-sm font-medium">Tipo de cuenta<select name="accountType" className="rounded-md border px-3 py-2"><option value="persona">Persona</option><option value="emprendimiento">Emprendimiento</option><option value="comercio">Comercio</option></select></label>
      <label className="grid gap-1 text-sm font-medium">Correo<input required name="email" type="email" className="rounded-md border px-3 py-2" /></label>
      <label className="grid gap-1 text-sm font-medium">Contrasena<input required name="password" type="password" minLength={8} className="rounded-md border px-3 py-2" /></label>
      <label htmlFor={termsId} className="flex items-start gap-2 text-sm text-muted">
        <input id={termsId} required name="terms" type="checkbox" className="mt-1" />
        Acepto los terminos y entiendo que los CI solo funcionan dentro de la comunidad.
      </label>
      <SubmitButton>Crear cuenta</SubmitButton>
    </form>
  );
}
