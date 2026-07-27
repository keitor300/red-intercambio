import { AdminShell } from "@/components/layout/admin-shell";
import { ManagementPage } from "@/components/placeholder-management";
export const metadata = { title: "Transacciones" };
export default function Page() { return <AdminShell title="Transacciones"><ManagementPage title="Libro contable global" description="Consulta de ledger_transactions y ledger_entries con balance por transaccion e idempotencia." /></AdminShell>; }
