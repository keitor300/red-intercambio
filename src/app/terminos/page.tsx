import { StaticPage } from "@/components/static-page";

export const metadata = { title: "Terminos y condiciones" };

export default function Page() {
  return (
    <StaticPage title="Terminos y condiciones" legal>
      <p>Texto provisorio para revision legal. El uso de la plataforma implica aceptar normas de convivencia, politicas de publicaciones permitidas y mecanismos de reclamo.</p>
      <p>La administracion puede ocultar publicaciones, suspender cuentas o revertir movimientos mediante transacciones inversas cuando corresponda.</p>
    </StaticPage>
  );
}
