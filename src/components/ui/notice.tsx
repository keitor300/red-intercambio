import { AlertTriangle } from "lucide-react";
import { creditNotice, legalNotice } from "@/lib/config";
import { cn } from "@/lib/utils";

export function CreditNotice({ legal = false, className }: { legal?: boolean; className?: string }) {
  return (
    <div className={cn("flex gap-3 rounded-2xl border border-[#dce5ff] bg-[#f7faff] p-4 text-xs font-medium text-[#4a5878] sm:text-sm", className)}>
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
      <p className="min-w-0 break-words leading-6">{legal ? legalNotice : creditNotice}</p>
    </div>
  );
}
