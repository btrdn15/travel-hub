import { useLang } from "@/lib/lang";
import { SITE_COPY } from "@/data/site-copy";
import { PRIVACY_COPY } from "@/data/privacy-copy";
import { PageShell, TextSection } from "@/components/page-shell";

export default function PrivacyPage() {
  const { lang } = useLang();
  const p = PRIVACY_COPY[lang];
  return (
    <PageShell title={SITE_COPY[lang].privacy.title}>
      <p className="mb-8 text-sm text-stone-500">{p.updated}</p>
      {p.sections.map((s) => (
        <TextSection key={s.title} title={s.title}>
          <p>{s.body}</p>
        </TextSection>
      ))}
    </PageShell>
  );
}
