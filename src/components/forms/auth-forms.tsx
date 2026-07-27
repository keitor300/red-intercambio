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
      <label className="grid gap-2 text-sm font-bold text-navy">Correo<input required name="email" type="email" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <label className="grid gap-2 text-sm font-bold text-navy">Contrasena<input required name="password" type="password" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <SubmitButton>Ingresar</SubmitButton>
    </form>
  );
}

export function RegisterForm({ action }: { action: (formData: FormData) => void | Promise<void> }) {
  const termsId = useId();
  return (
    <form action={action} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-navy">Nombre<input required name="firstName" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Apellido<input required name="lastName" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-navy">Nombre visible<input required name="displayName" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-navy">Provincia<input required name="province" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Localidad<input required name="city" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-navy">Tipo de cuenta<select name="accountType" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="persona">Persona</option><option value="emprendimiento">Emprendimiento</option><option value="comercio">Comercio</option></select></label>
      <label className="grid gap-2 text-sm font-bold text-navy">Correo<input required name="email" type="email" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <label className="grid gap-2 text-sm font-bold text-navy">Contrasena<input required name="password" type="password" minLength={8} className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <label htmlFor={termsId} className="flex items-start gap-2 text-sm text-muted">
        <input id={termsId} required name="terms" type="checkbox" className="mt-1" />
        Acepto los terminos y entiendo que los CI solo funcionan dentro de la comunidad.
      </label>
      <SubmitButton>Crear cuenta</SubmitButton>
    </form>
  );
}
