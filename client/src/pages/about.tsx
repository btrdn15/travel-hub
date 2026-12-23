import { useLang } from "@/lib/lang";
import { SITE_COPY } from "@/data/site-copy";
import { ABOUT_COPY, ABOUT_INTRO, ABOUT_MISSION, ABOUT_PRINCIPLES, WHY_US } from "@/data/about-copy";
import { REVIEWS, TEAM } from "@/data/company-info";
import { COMPANY } from "@shared/company";
import { PageShell, TextSection } from "@/components/page-shell";
import { ReviewList } from "@/components/reviews";
import { brand } from "@/lib/brand";

/** About Us. Бүртгэл, байршил: shared/company.ts; баг, сэтгэгдэл: data/company-info.ts (хоосон бол харагдахгүй). */
export default function AboutPage() {
  const { lang } = useLang();
  const c = SITE_COPY[lang];

  const details: { label: string; value: string; map?: string }[] = [
    { label: ABOUT_COPY.companyName[lang], value: COMPANY.legalName[lang] },
    { label: ABOUT_COPY.registeredOn[lang], value: COMPANY.registeredOnText[lang] },
    { label: ABOUT_COPY.registration[lang], value: COMPANY.registrationNumber },
    { label: ABOUT_COPY.certificate[lang], value: COMPANY.certificateNumber },
    { label: ABOUT_COPY.license[lang], value: COMPANY.licenseNumber },
    { label: ABOUT_COPY.activity[lang], value: COMPANY.activity[lang] },
    { label: ABOUT_COPY.location[lang], value: COMPANY.location[lang], map: COMPANY.mapUrl },
  ].filter((d) => d.value);

  return (
    <PageShell title={c.about.title}>
      <div className="mb-10 space-y-4 text-base leading-relaxed text-stone-700">
        {ABOUT_INTRO.map((p) => (
          <p key={p.en}>{p[lang]}</p>
        ))}
      </div>

      <TextSection title={ABOUT_COPY.missionTitle[lang]}>
        <p>{ABOUT_MISSION[lang]}</p>
      </TextSection>

      <TextSection title={c.home.whyTitle}>
        <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
          {WHY_US.map((w) => (
            <div key={w.title.en}>
              <dt className="font-semibold" style={{ color: brand.forest }}>{w.title[lang]}</dt>
              <dd className="mt-1">{w.text[lang]}</dd>
            </div>
          ))}
        </dl>
      </TextSection>

      <TextSection title={ABOUT_COPY.principlesTitle[lang]}>
        {ABOUT_PRINCIPLES.map((p) => (
          <p key={p.en}>{p[lang]}</p>
        ))}
      </TextSection>

      {details.length > 0 && (
        <TextSection title={ABOUT_COPY.companyTitle[lang]}>
          <dl className="divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white">
            {details.map((d) => (
              <div key={d.label} className="p-4">
                <dt className="text-sm text-stone-500">{d.label}</dt>
                <dd className="mt-1 font-medium text-stone-800">
                  {d.map ? (
                    <a
                      href={d.map}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4"
                    >
                      {d.value}
                    </a>
                  ) : (
                    d.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </TextSection>
      )}

      {TEAM.length > 0 && (
        <TextSection title={ABOUT_COPY.teamTitle[lang]}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {TEAM.map((m) => (
              <li key={m.name} className="rounded-xl border border-stone-200 bg-white p-5">
                {m.photo && (
                  <img src={m.photo} alt={m.name} loading="lazy" className="mb-3 h-20 w-20 rounded-full object-cover" />
                )}
                <p className="font-semibold" style={{ color: brand.forest }}>{m.name}</p>
                <p className="text-sm text-stone-500">{m.role[lang]}</p>
                {m.bio && <p className="mt-2 text-sm">{m.bio[lang]}</p>}
              </li>
            ))}
          </ul>
        </TextSection>
      )}

      {REVIEWS.length > 0 && (
        <TextSection title={ABOUT_COPY.reviewsTitle[lang]}>
          <ReviewList reviews={REVIEWS} />
        </TextSection>
      )}
    </PageShell>
  );
}
