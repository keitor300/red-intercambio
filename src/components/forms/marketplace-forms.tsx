"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { listingSchema, transferSchema } from "@/lib/domain/schemas";
import type { Category } from "@/lib/data";
import { Button } from "@/components/ui/button";

export function ListingForm({ categories, action }: { categories: Category[]; action: (formData: FormData) => void | Promise<void> }) {
  const { register, formState: { errors } } = useForm({
    resolver: zodResolver(listingSchema),
    defaultValues: { listingType: "product", condition: "used", modality: "retiro", stock: 1 },
  });
  return (
    <form action={action} className="grid gap-4 rounded-lg border bg-white p-5">
      <label className="grid gap-1 text-sm font-medium">Titulo<input {...register("title")} name="title" className="rounded-md border px-3 py-2" />{errors.title && <span className="text-xs text-[#b42318]">{errors.title.message}</span>}</label>
      <label className="grid gap-1 text-sm font-medium">Descripcion<textarea {...register("description")} name="description" rows={5} className="rounded-md border px-3 py-2" />{errors.description && <span className="text-xs text-[#b42318]">{errors.description.message}</span>}</label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1 text-sm font-medium">Categoria<select {...register("categoryId")} name="categoryId" className="rounded-md border px-3 py-2">{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
        <label className="grid gap-1 text-sm font-medium">Tipo<select {...register("listingType")} name="listingType" className="rounded-md border px-3 py-2"><option value="product">Producto</option><option value="service">Servicio</option></select></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-1 text-sm font-medium">Precio CI<input {...register("priceCi", { valueAsNumber: true })} name="priceCi" type="number" min="1" className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-1 text-sm font-medium">Stock<input {...register("stock", { valueAsNumber: true })} name="stock" type="number" min="0" className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-1 text-sm font-medium">Condicion<select {...register("condition")} name="condition" className="rounded-md border px-3 py-2"><option value="new">Nuevo</option><option value="used">Usado</option><option value="not_applicable">No aplica</option></select></label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="grid gap-1 text-sm font-medium">Modalidad<select {...register("modality")} name="modality" className="rounded-md border px-3 py-2"><option value="presencial">Presencial</option><option value="a_domicilio">A domicilio</option><option value="remoto">Remoto</option><option value="retiro">Retiro</option></select></label>
        <label className="grid gap-1 text-sm font-medium">Provincia<input {...register("province")} name="province" className="rounded-md border px-3 py-2" /></label>
        <label className="grid gap-1 text-sm font-medium">Localidad<input {...register("city")} name="city" className="rounded-md border px-3 py-2" /></label>
      </div>
      <label className="grid gap-1 text-sm font-medium">Etiquetas<input {...register("tags")} name="tags" placeholder="reparacion, taller, zona norte" className="rounded-md border px-3 py-2" /></label>
      <Button>Enviar a revision</Button>
    </form>
  );
}

export function TransferForm({ action }: { action: (formData: FormData) => void | Promise<void> }) {
  const idempotencyKey = useMemo(() => crypto.randomUUID(), []);
  useForm({ resolver: zodResolver(transferSchema) });
  return (
    <form action={action} className="grid gap-4 rounded-lg border bg-white p-5">
      <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
      <label className="grid gap-1 text-sm font-medium">ID del destinatario<input required name="recipientId" className="rounded-md border px-3 py-2" placeholder="UUID del perfil" /></label>
      <label className="grid gap-1 text-sm font-medium">Importe<input required name="amountCi" type="number" min="1" className="rounded-md border px-3 py-2" /></label>
      <label className="grid gap-1 text-sm font-medium">Concepto<textarea required name="concept" rows={3} className="rounded-md border px-3 py-2" /></label>
      <div className="rounded-md border bg-[#fffdf4] p-3 text-sm text-[#5f4a12]">Revisa destinatario e importe. La transferencia genera un movimiento contable y no puede duplicarse con la misma clave.</div>
      <Button>Confirmar transferencia</Button>
    </form>
  );
}
