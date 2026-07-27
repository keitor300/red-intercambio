import type { ReactNode } from "react";
import { ArrowUpRight, CheckCircle2, Circle, Sparkles } from "lucide-react";
import { cn, formatCI } from "@/lib/utils";
import { Button } from "./button";
import { Badge, Card } from "./card";

export const categoryStyles = [
  "bg-[#ecf3ff] text-[#3e6df6]",
  "bg-[#fff0e6] text-[#eb7b38]",
  "bg-[#eaf8f0] text-[#2b9d65]",
  "bg-[#f2edff] text-[#7b54e8]",
  "bg-[#eaf8ff] text-[#2497c9]",
  "bg-[#fff7df] text-[#c08418]",
  "bg-[#f4f6fb] text-[#667085]",
];

export function WalletCard({
  balance = 2150,
  className,
}: {
  balance?: number;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#4778ff,#6d91ff)] p-6 text-white shadow-[0_22px_55px_rgba(78,123,255,0.32)]",
        className,
      )}
    >
      <div className="absolute -right-10 -top-10 h-36 w-36 rounded-full bg-white/15" />
      <div className="absolute bottom-0 right-0 h-28 w-44 rounded-tl-full bg-white/10" />
      <div className="relative">
        <p className="text-sm font-medium text-white/80">Mi billetera</p>
        <p className="mt-3 text-4xl font-bold tracking-tight">{formatCI(balance)}</p>
        <p className="mt-1 text-sm text-white/78">Creditos de Intercambio</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="secondary" size="sm" className="border-white/20 bg-white text-primary hover:bg-white/92">
            Enviar creditos
          </Button>
          <Button variant="ghost" size="sm" className="text-white shadow-none hover:bg-white/12">
            Ver movimientos
          </Button>
        </div>
      </div>
    </div>
  );
}

export function CategoryPill({
  icon,
  label,
  tone = 0,
  active,
  className,
}: {
  icon: ReactNode;
  label: string;
  tone?: number;
  active?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex min-h-24 flex-col items-center justify-center gap-3 rounded-2xl border border-[#e7ecfa] bg-white px-4 py-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-[0_16px_38px_rgba(34,50,100,0.1)]",
        active && "border-primary bg-[#f5f8ff]",
        className,
      )}
    >
      <span className={cn("grid h-11 w-11 place-items-center rounded-2xl", categoryStyles[tone % categoryStyles.length])}>
        {icon}
      </span>
      <span className="text-sm font-bold text-navy">{label}</span>
    </div>
  );
}

export function ActivityChart({ className }: { className?: string }) {
  const bars = [36, 52, 45, 62, 50, 72, 58, 76, 64, 84, 70, 88];
  return (
    <Card className={cn("p-5", className)}>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="font-bold text-navy">Actividad reciente</h3>
          <p className="text-xs text-muted">Intercambios, publicaciones y usuarios</p>
        </div>
        <Badge>Este mes</Badge>
      </div>
      <div className="flex h-40 items-end gap-2 rounded-2xl bg-[#f7f9ff] p-4">
        {bars.map((height, index) => (
          <div key={index} className="flex flex-1 flex-col items-center gap-2">
            <div className="w-full rounded-t-full bg-[linear-gradient(180deg,#4e7bff,#b7c8ff)]" style={{ height: `${height}%` }} />
          </div>
        ))}
      </div>
    </Card>
  );
}

export function TopCategories({ className }: { className?: string }) {
  const categories = [
    ["Servicios", 28, "#4e7bff"],
    ["Hogar", 21, "#fb8d4a"],
    ["Educacion", 18, "#5cc99a"],
    ["Salud", 12, "#7c6cf2"],
    ["Alimentos", 9, "#f0b43d"],
  ] as const;
  return (
    <Card className={cn("p-5", className)}>
      <h3 className="font-bold text-navy">Top categorias</h3>
      <div className="mt-5 space-y-4">
        {categories.map(([label, value, color]) => (
          <div key={label}>
            <div className="mb-1 flex items-center justify-between text-xs font-semibold text-muted">
              <span>{label}</span>
              <span>{value}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#eef2fb]">
              <div className="h-2 rounded-full" style={{ width: `${value * 3}%`, backgroundColor: color }} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function DataList({
  title,
  items,
  className,
}: {
  title: string;
  items: Array<{ title: string; meta: string; value?: string }>;
  className?: string;
}) {
  return (
    <Card className={cn("p-5", className)}>
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-bold text-navy">{title}</h3>
        <ArrowUpRight className="h-4 w-4 text-primary" />
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.title} className="flex items-center justify-between gap-3 rounded-2xl bg-[#f8faff] p-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-primary shadow-sm">
                <Circle className="h-3 w-3 fill-current" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-navy">{item.title}</p>
                <p className="text-xs text-muted">{item.meta}</p>
              </div>
            </div>
            {item.value ? <span className="text-sm font-bold text-primary">{item.value}</span> : null}
          </div>
        ))}
      </div>
    </Card>
  );
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: ReactNode }) {
  return (
    <div className="rounded-3xl border border-dashed border-[#cfd9f4] bg-[#fbfcff] p-8 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#eef3ff] text-primary">
        <Sparkles className="h-6 w-6" />
      </span>
      <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

export function StatusItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-2 text-sm leading-6 text-muted">
      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
      <span>{children}</span>
    </li>
  );
}
