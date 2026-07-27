import { AlertTriangle } from "lucide-react";
import { creditNotice, legalNotice } from "@/lib/config";
import { cn } from "@/lib/utils";

export function CreditNotice({ legal = false, className }: { legal?: boolean; className?: string }) {
  return (
    <div className={cn("flex gap-3 rounded-lg border bg-[#fffdf4] p-4 text-sm text-[#5f4a12]", className)}>
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <p>{legal ? legalNotice : creditNotice}</p>
    </div>
  );
}
