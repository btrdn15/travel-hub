import { useEffect } from "react";
import { useLang } from "@/lib/lang";
import { SITE_COPY } from "@/data/site-copy";
import { PageShell, TextSection } from "@/components/page-shell";

/** Захиалгын нөхцөл: захиалга, төлбөр, цуцлалт, аюулгүй байдал (2027 баримтаас) */
export default function TermsPage() {
  const { lang } = useLang();
  const c = SITE_COPY[lang];
  // SPA тул хуудас зурагдсаны дараа hash руу өөрсдөө гүйлгэнэ
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <PageShell title={c.footer.terms}>
      <TextSection title={c.faq.bookingTitle}>
        <p>{c.faq.booking}</p>
      </TextSection>
      <TextSection title={c.faq.paymentTitle}>
        <p>{c.faq.payment}</p>
      </TextSection>
      <TextSection id="cancellation" title={c.faq.cancellationTitle}>
        <p>{c.faq.cancellation}</p>
      </TextSection>
      <TextSection title={c.travelInfo.safetyTitle}>
        <p>{c.travelInfo.safety}</p>
      </TextSection>
    </PageShell>
  );
}
