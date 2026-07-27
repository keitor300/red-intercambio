import { StaticPage } from "@/components/static-page";

export const metadata = { title: "Politica de privacidad" };

export default function Page() {
  return (
    <StaticPage title="Politica de privacidad" legal>
      <p>Texto provisorio para revision legal. Se almacenan datos necesarios para operar perfiles, publicaciones, conversaciones, transacciones, reclamos y auditoria.</p>
      <p>No se muestran direcciones privadas; solo ubicacion general declarada por el usuario.</p>
    </StaticPage>
  );
}
