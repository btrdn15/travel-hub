import { Mail, MessageCircle, Phone } from "lucide-react";
import { useLang } from "@/lib/lang";
import { ASK_ON_WHATSAPP, CONTACT, whatsappUrl } from "@/data/website-content";
import { brand } from "@/lib/brand";

/** Холбоо барих хуудасны маягтын дээрх утас, имэйл, WhatsApp */
export function ContactOptions() {
  const { lang } = useLang();
  const whatsapp = whatsappUrl();
  const item =
    "flex min-h-12 items-center gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 font-medium text-stone-900 transition-colors hover:border-stone-400";
  const icon = { className: "h-5 w-5 shrink-0", style: { color: brand.gold }, "aria-hidden": true } as const;

  return (
    <div className="mb-10 grid gap-3 sm:grid-cols-2">
      {CONTACT.phones.map((p, i) => (
        <a key={p} href={CONTACT.phoneHref[i]} className={item}>
          <Phone {...icon} />
          {p}
        </a>
      ))}
      {whatsapp && (
        <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={item}>
          <MessageCircle {...icon} />
          {ASK_ON_WHATSAPP[lang]}
        </a>
      )}
      <a href={`mailto:${CONTACT.email}`} className={`${item} break-all`}>
        <Mail {...icon} />
        {CONTACT.email}
      </a>
    </div>
  );
}
