import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("rounded-3xl border border-[#e7ecfa] bg-white shadow-[0_18px_55px_rgba(34,50,100,0.08)]", className)}
      {...props}
    />
  );
}

export function Section({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return <section className={cn("mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8", className)} {...props} />;
}

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-[#dce5ff] bg-[#f3f6ff] px-3 py-1 text-xs font-semibold text-primary",
        className,
      )}
      {...props}
    />
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase text-primary">{eyebrow}</p> : null}
      <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">{title}</h2>
      {description ? <p className="mt-3 text-base leading-7 text-muted">{description}</p> : null}
    </div>
  );
}

export function StatCard({ label, value, helper, className }: { label: string; value: string; helper?: string; className?: string }) {
  return (
    <Card className={cn("p-5", className)}>
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold text-navy">{value}</p>
      {helper ? <p className="mt-2 text-xs font-medium text-muted">{helper}</p> : null}
    </Card>
  );
}
