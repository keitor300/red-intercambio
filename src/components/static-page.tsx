import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Section } from "@/components/ui/card";
import { CreditNotice } from "@/components/ui/notice";

export function StaticPage({ title, children, legal = false }: { title: string; children: React.ReactNode; legal?: boolean }) {
  return (
    <>
      <SiteHeader />
      <main>
        <Section className="max-w-4xl">
          <div className="rounded-[2rem] border border-[#e7ecfa] bg-white p-8 shadow-[0_18px_55px_rgba(34,50,100,0.08)]">
            <h1 className="text-4xl font-bold text-navy">{title}</h1>
            <div className="prose prose-slate mt-6 max-w-none text-muted">{children}</div>
            <CreditNotice legal={legal} className="mt-8" />
          </div>
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
