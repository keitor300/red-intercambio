"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { listingSchema, transferSchema } from "@/lib/domain/schemas";
import type { Category } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Badge, Card } from "@/components/ui/card";

export function ListingForm({ categories, action }: { categories: Category[]; action: (formData: FormData) => void | Promise<void> }) {
  const { register, formState: { errors } } = useForm({
    resolver: zodResolver(listingSchema),
    defaultValues: { listingType: "product", condition: "used", modality: "retiro", stock: 1 },
  });
  return (
    <form action={action} className="grid gap-5 rounded-3xl border border-[#e7ecfa] bg-white p-6 shadow-[0_18px_55px_rgba(34,50,100,0.08)]">
      <div className="grid gap-2">
        <Badge>Nuevo intercambio</Badge>
        <h2 className="text-2xl font-bold text-navy">Detalles de la publicacion</h2>
        <p className="text-sm text-muted">Completa la informacion principal. La publicacion queda en revision antes de mostrarse en el explorador.</p>
      </div>
      <label className="grid gap-2 text-sm font-bold text-navy">Titulo<input {...register("title")} name="title" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3 text-sm font-medium outline-none focus:border-primary" />{errors.title && <span className="text-xs text-danger">{errors.title.message}</span>}</label>
      <label className="grid gap-2 text-sm font-bold text-navy">Descripcion<textarea {...register("description")} name="description" rows={5} className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3 text-sm font-medium outline-none focus:border-primary" />{errors.description && <span className="text-xs text-danger">{errors.description.message}</span>}</label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-navy">Categoria<select {...register("categoryId")} name="categoryId" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3">{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Tipo<select {...register("listingType")} name="listingType" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="product">Producto</option><option value="service">Servicio</option></select></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-bold text-navy">Precio CI<input {...register("priceCi", { valueAsNumber: true })} name="priceCi" type="number" min="1" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Stock<input {...register("stock", { valueAsNumber: true })} name="stock" type="number" min="0" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Condicion<select {...register("condition")} name="condition" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="new">Nuevo</option><option value="used">Usado</option><option value="not_applicable">No aplica</option></select></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-2 text-sm font-bold text-navy">Modalidad<select {...register("modality")} name="modality" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3"><option value="presencial">Presencial</option><option value="a_domicilio">A domicilio</option><option value="remoto">Remoto</option><option value="retiro">Retiro</option></select></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Provincia<input {...register("province")} name="province" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
        <label className="grid gap-2 text-sm font-bold text-navy">Localidad<input {...register("city")} name="city" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      </div>
      <label className="grid gap-2 text-sm font-bold text-navy">Etiquetas<input {...register("tags")} name="tags" placeholder="reparacion, taller, zona norte" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <Button>Enviar a revision</Button>
    </form>
  );
}

export function TransferForm({ action }: { action: (formData: FormData) => void | Promise<void> }) {
  const idempotencyKey = useMemo(() => crypto.randomUUID(), []);
  useForm({ resolver: zodResolver(transferSchema) });
  return (
    <form action={action} className="grid gap-4 rounded-3xl border border-[#e7ecfa] bg-white p-6 shadow-[0_18px_55px_rgba(34,50,100,0.08)]">
      <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
      <Card className="bg-[linear-gradient(135deg,#4778ff,#6d91ff)] p-5 text-white">
        <p className="text-sm text-white/78">Transferencia segura</p>
        <p className="mt-2 text-2xl font-bold">Revision antes de confirmar</p>
      </Card>
      <label className="grid gap-2 text-sm font-bold text-navy">ID del destinatario<input required name="recipientId" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" placeholder="UUID del perfil" /></label>
      <label className="grid gap-2 text-sm font-bold text-navy">Importe<input required name="amountCi" type="number" min="1" className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <label className="grid gap-2 text-sm font-bold text-navy">Concepto<textarea required name="concept" rows={3} className="rounded-2xl border border-[#dfe7fb] bg-[#fbfcff] px-4 py-3" /></label>
      <div className="rounded-2xl border border-[#dce5ff] bg-[#f7faff] p-4 text-sm font-medium text-muted">Revisa destinatario e importe. La transferencia genera un movimiento contable y no puede duplicarse con la misma clave.</div>
      <Button>Confirmar transferencia</Button>
    </form>
  );
}
