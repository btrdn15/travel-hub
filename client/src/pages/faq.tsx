import { Link } from "wouter";
import { useLang, usePaths } from "@/lib/lang";
import { SITE_COPY } from "@/data/site-copy";
import { PageShell } from "@/components/page-shell";
import { brand } from "@/lib/brand";

/** FAQ. Захиалга, төлбөр, цуцлалтын нөхцөл тусдаа хуудастай: pages/terms.tsx */
export default function FaqPage() {
  const { lang } = useLang();
  const paths = usePaths();
  const c = SITE_COPY[lang];
  return (
    <PageShell title={c.faq.title}>
      <dl className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
        {c.faq.items.map((item) => (
          <div key={item.q} className="p-4">
            <dt className="font-semibold" style={{ color: brand.forest }}>{item.q}</dt>
            <dd className="mt-1 text-stone-700">{item.a}</dd>
          </div>
        ))}
      </dl>
      <Link
        href={paths.page("terms")}
        className="mt-8 inline-block font-semibold underline underline-offset-4"
        style={{ color: brand.forest }}
      >
        {c.footer.terms}
      </Link>
    </PageShell>
  );
}
