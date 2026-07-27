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
          <h1 className="text-4xl font-bold text-primary">{title}</h1>
          <div className="prose prose-slate mt-6 max-w-none text-muted">{children}</div>
          <CreditNotice legal={legal} className="mt-8" />
        </Section>
      </main>
      <SiteFooter />
    </>
  );
}
