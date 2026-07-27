import { StaticPage } from "@/components/static-page";

export const metadata = { title: "Como funciona" };

export default function Page() {
  return (
    <StaticPage title="Como funciona">
      <p>Red Intercambio permite publicar productos o servicios con precio en CI, contactar a otras personas y completar operaciones registradas en un libro contable.</p>
      <h2>1. Publica</h2><p>La publicacion pasa por estados de revision y puede pausarse, reactivarse o archivarse.</p>
      <h2>2. Intercambia</h2><p>Las compras y transferencias se ejecutan mediante funciones transaccionales en Supabase.</p>
      <h2>3. Usa tus creditos</h2><p>El saldo se calcula desde movimientos, sin edicion directa desde el cliente.</p>
    </StaticPage>
  );
}
