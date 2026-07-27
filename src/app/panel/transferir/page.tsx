import { transferAction } from "@/app/actions";
import { TransferForm } from "@/components/forms/marketplace-forms";
import { AppShell } from "@/components/layout/app-shell";

export const metadata = { title: "Transferir CI" };
export default function Page() {
  return <AppShell title="Transferir CI"><TransferForm action={transferAction} /></AppShell>;
}
