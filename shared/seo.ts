/**
 * Хуудас бүрийн гарчиг, тайлбар, canonical, hreflang, JSON-LD, sitemap.
 * Server HTML-д шууд оруулна (хайлтын систем, Facebook preview JS ажиллуулахгүй ч уншина),
 * client хуудас солигдоход мөн энэ функцээр шинэчилнэ.
 */
import {
  SITE_LANGS,
  TOURS_2027,
  formatUsd,
  getFromPriceUsd,
  getTour2027,
  type SiteLang,
  type TourCatalogEntry,
} from "./tours-2027";
import { COMPANY } from "./company";
import { PAGE_SEGMENTS, langFromPath, localizedPath, tourPath, type PageKey } from "./site-routes";

export const SITE_ORIGIN = "https://www.olonnuurtravel.mn";
const BRAND = "Olon Nuur Travel";
const OG_IMAGE = `${SITE_ORIGIN}/hero-eagle.jpg`;

type Meta = { title: string; description: string };

const PAGE_META: Record<PageKey, Record<SiteLang, Meta>> = {
  home: {
    en: { title: "Mongolia Small-Group Tours: Fishing, Wildlife, Nomads", description: "Small-group fishing, wildlife photography, horse riding and nomadic culture tours in Mongolia, run by a local team. Prices per person in USD." },
    ko: { title: "몽골 소규모 여행: 낚시, 야생동물, 유목 문화", description: "현지 팀이 운영하는 몽골 소규모 여행. 낚시, 야생동물 사진, 승마, 유목 문화 체험과 1인당 USD 요금을 확인하세요." },
    mn: { title: "Монголын жижиг бүлгийн аялал: загасчлал, байгаль, нүүдэлчин", description: "Загасчлал, зэрлэг амьтны гэрэл зураг, морин аялал, нүүдлийн соёлын жижиг бүлгийн аяллууд. Үнэ нэг хүнээр, USD." },
    ja: { title: "モンゴル少人数ツアー：釣り・野生動物・遊牧文化", description: "現地チームによるモンゴルの少人数ツアー。釣り、野生動物写真、乗馬、遊牧文化体験。料金は1名あたりUSDで表示しています。" },
  },
  tours: {
    en: { title: "Mongolia Tours 2027: Fishing, Horse Riding, Photography", description: "Compare our six Mongolia tours by season, length, group size and price per person." },
    ko: { title: "2027 몽골 여행 상품: 낚시, 승마, 사진", description: "6가지 몽골 여행 상품을 시즌, 기간, 인원, 1인당 요금으로 비교하세요." },
    mn: { title: "2027 оны аяллууд: загасчлал, морин аялал, гэрэл зураг", description: "Зургаан аяллыг улирал, хугацаа, бүлгийн хэмжээ, нэг хүний үнээр нь харьцуулаарай." },
    ja: { title: "2027年モンゴルツアー一覧：釣り・乗馬・写真", description: "6つのモンゴルツアーをシーズン、期間、人数、1名あたりの料金で比較できます。" },
  },
  departures: {
    en: { title: "2027 Mongolia Tour Dates", description: "Fixed 2027 departure dates for the wildlife photography tour. All other tours run as private departures on request." },
    ko: { title: "2027 몽골 여행 출발 일정", description: "야생동물 사진 탐험의 2027년 확정 출발일. 다른 상품은 문의 시 단독 일정으로 진행합니다." },
    mn: { title: "2027 оны аяллын огноо", description: "Гэрэл зургийн аяллын 2027 оны тогтсон огноо. Бусад аялал хүсэлтээр, хувийн огноогоор явна." },
    ja: { title: "2027年モンゴルツアー出発日", description: "野生動物写真ツアーの2027年確定出発日。その他のツアーはご希望に応じたプライベート日程で催行します。" },
  },
  about: {
    en: { title: "About Us", description: "Who we are and how we run small-group tours in Mongolia: clear terms, safety first, respect for nature and the law." },
    ko: { title: "회사 소개", description: "Olon Nuur Travel 소개와 운영 원칙: 명확한 조건, 안전 우선, 자연과 법규 존중." },
    mn: { title: "Бидний тухай", description: "Бид хэн бэ, жижиг бүлгийн аяллаа хэрхэн зохион байгуулдаг вэ: тодорхой нөхцөл, аюулгүй байдал, байгаль, хуулийг хүндэтгэх." },
    ja: { title: "会社案内", description: "Olon Nuur Travelのご紹介と運営方針：明確な条件、安全第一、自然と法令の尊重。" },
  },
  travelInfo: {
    en: { title: "Mongolia Travel Information", description: "Insurance, safety and what we send you before your Mongolia tour." },
    ko: { title: "몽골 여행 안내", description: "여행자 보험, 안전, 출발 전 안내 자료에 관한 정보입니다." },
    mn: { title: "Аяллын мэдээлэл", description: "Даатгал, аюулгүй байдал, аяллын өмнө бидний илгээдэг мэдээлэл." },
    ja: { title: "モンゴル旅行情報", description: "旅行保険、安全、ご出発前にお送りするご案内について。" },
  },
  faq: {
    en: { title: "FAQ", description: "Answers about flights, airport transfers, private tours and the hunting tour." },
    ko: { title: "자주 묻는 질문", description: "항공권, 공항 픽업, 프라이빗 여행, 사냥 여행에 관한 답변입니다." },
    mn: { title: "Асуулт, хариулт", description: "Нислэг, нисэх буудлын тосолт, хувийн аялал, ангийн аяллын талаарх хариултууд." },
    ja: { title: "よくある質問", description: "航空券、空港送迎、プライベートツアー、狩猟ツアーに関するご質問にお答えします。" },
  },
  terms: {
    en: { title: "Booking Terms", description: "How to book, deposit and balance payment, cancellation refunds and date changes." },
    ko: { title: "예약 규정", description: "예약 방법, 예약금과 잔금, 취소 환불 및 날짜 변경 규정입니다." },
    mn: { title: "Захиалгын нөхцөл", description: "Захиалах, урьдчилгаа, үлдэгдэл төлөх, цуцлах, огноо өөрчлөх нөхцөл." },
    ja: { title: "予約規定", description: "ご予約方法、デポジットと残金、キャンセル時の返金、日程変更について。" },
  },
  contact: {
    en: { title: "Contact and Tour Request", description: "Call, email or send a tour request. We reply within 24 hours, including weekends." },
    ko: { title: "문의 및 예약", description: "전화, 이메일 또는 양식으로 문의하세요. 주말 포함 24시간 이내에 답변합니다." },
    mn: { title: "Холбоо барих, аялал хүсэх", description: "Утсаар, имэйлээр эсвэл маягтаар хүсэлтээ илгээнэ үү. Амралтын өдөр ч 24 цагийн дотор хариулна." },
    ja: { title: "お問い合わせ・ツアーのご依頼", description: "お電話、メール、フォームでお問い合わせください。週末を含め24時間以内にご返信します。" },
  },
  privacy: {
    en: { title: "Privacy Policy", description: "What personal data we collect through this website, why, and your choices." },
    ko: { title: "개인정보 처리방침", description: "본 웹사이트에서 수집하는 개인정보, 이용 목적, 이용자의 권리를 안내합니다." },
    mn: { title: "Нууцлалын бодлого", description: "Сайтаар ямар хувийн мэдээлэл, юуны тулд цуглуулдаг, таны эрхийн тухай." },
    ja: { title: "プライバシーポリシー", description: "本サイトで取得する個人情報、利用目的、お客様の権利について。" },
  },
  gallery: {
    en: { title: "Mongolia Photo Gallery", description: "Photos of Mongolian birds, nomadic life and winter landscapes." },
    ko: { title: "몽골 사진 갤러리", description: "몽골의 새, 유목민의 생활, 겨울 풍경 사진입니다." },
    mn: { title: "Зургийн цомог", description: "Монголын шувууд, нүүдэлчдийн ахуй, өвлийн байгалийн зургууд." },
    ja: { title: "モンゴル写真ギャラリー", description: "モンゴルの野鳥、遊牧民の暮らし、冬の風景の写真です。" },
  },
  comic: {
    en: { title: "Comic", description: "Read the Olon Nuur Travel comic, episodes 1 to 4." },
    ko: { title: "만화", description: "Olon Nuur Travel 만화 1~4화를 읽어보세요." },
    mn: { title: "Комик", description: "Olon Nuur Travel комикийн 1–4-р ангийг уншаарай." },
    ja: { title: "コミック", description: "Olon Nuur Travelのコミック、第1話から第4話まで。" },
  },
};

function tourMeta(tour: TourCatalogEntry, lang: SiteLang): Meta {
  const from = getFromPriceUsd(tour.slug);
  const price = from === null ? null : formatUsd(from);
  const group = `${tour.minPeople}–${tour.maxPeople}`;
  const line = tour.tagline[lang];
  const name = tour.name[lang];
  switch (lang) {
    case "ko":
      return {
        title: `${name} (${tour.days}일)`,
        description: `몽골 ${name}: ${tour.nights}박 ${tour.days}일, ${group}명, ${line}. ${price ? `1인당 ${price}부터.` : "현재 정보 문의만 가능합니다."}`,
      };
    case "mn":
      return {
        title: `${name} (${tour.days} өдөр)`,
        description: `${name}: ${tour.days} өдөр ${tour.nights} шөнө, ${group} хүн, ${line}. ${price ? `Нэг хүний үнэ ${price}-аас.` : "Одоогоор зөвхөн мэдээллийн хүсэлт авч байна."}`,
      };
    case "ja":
      return {
        title: `${name}（${tour.days}日間）`,
        description: `モンゴル ${name}：${tour.days}日間${tour.nights}泊、${group}名、${line}。${price ? `1名あたり${price}から。` : "現在は情報のお問い合わせのみ承ります。"}`,
      };
    default:
      return {
        title: `${name}, Mongolia (${tour.days} Days)`,
        description: `${name} in Mongolia: ${tour.days} days, ${tour.nights} nights, ${group} travelers, ${line}. ${price ? `From ${price} per person.` : "Information inquiries only."}`,
      };
  }
}

export type Seo = Meta & {
  lang: SiteLang;
  /** null = индекслэхгүй хуудас (admin, 404) */
  canonical: string | null;
  alternates: { hreflang: string; href: string }[];
  jsonLd: object[];
};

function organization() {
  return {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    "@id": `${SITE_ORIGIN}/#organization`,
    name: BRAND,
    legalName: COMPANY.legalName.en,
    foundingDate: COMPANY.registeredOn,
    identifier: COMPANY.registrationNumber,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Bayangol District",
      addressLocality: "Ulaanbaatar",
      addressCountry: "MN",
    },
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/favicon-192.png`,
    image: OG_IMAGE,
    email: "olonnuurtravel@gmail.com",
    telephone: "+97688012341",
    sameAs: [
      "https://www.instagram.com/olonnurtravel/",
      "https://www.facebook.com/people/Olon-nuur-travel/61587187435858/",
    ],
  };
}

function touristTrip(tour: TourCatalogEntry, lang: SiteLang, description: string) {
  const prices = Object.values(tour.pricesUsd ?? {});
  return {
    "@context": "https://schema.org",
    "@type": "TouristTrip",
    name: tour.name[lang],
    description,
    url: `${SITE_ORIGIN}${tourPath(lang, tour.slug)}`,
    provider: { "@type": "TravelAgency", "@id": `${SITE_ORIGIN}/#organization`, name: BRAND, url: SITE_ORIGIN },
    ...(prices.length > 0 && {
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "USD",
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        offerCount: prices.length,
      },
    }),
  };
}

function alternatesFor(pathFor: (lang: SiteLang) => string) {
  return [
    ...SITE_LANGS.map((l) => ({ hreflang: l as string, href: SITE_ORIGIN + pathFor(l) })),
    { hreflang: "x-default", href: SITE_ORIGIN + pathFor("en") },
  ];
}

export function getSeo(pathname: string): Seo {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
  const lang = langFromPath(path) ?? "en";
  const rest = path === "/" ? "" : path.split("/").slice(2).join("/");
  const isSitePath = path === "/" || langFromPath(path) !== null;

  if (isSitePath) {
    const tour = rest.startsWith("tours/") ? getTour2027(rest.slice("tours/".length)) : undefined;
    if (tour) {
      const meta = tourMeta(tour, lang);
      return {
        title: `${meta.title} | ${BRAND}`,
        description: meta.description,
        lang,
        canonical: SITE_ORIGIN + tourPath(lang, tour.slug),
        alternates: alternatesFor((l) => tourPath(l, tour.slug)),
        jsonLd: [touristTrip(tour, lang, meta.description)],
      };
    }
    const page = (Object.keys(PAGE_SEGMENTS) as PageKey[]).find((k) => PAGE_SEGMENTS[k] === rest);
    if (page) {
      const meta = PAGE_META[page][lang];
      return {
        title: `${meta.title} | ${BRAND}`,
        description: meta.description,
        lang,
        canonical: SITE_ORIGIN + localizedPath(lang, page),
        alternates: alternatesFor((l) => localizedPath(l, page)),
        jsonLd: page === "home" || page === "about" || page === "contact" ? [organization()] : [],
      };
    }
  }

  return { title: BRAND, description: PAGE_META.home.en.description, lang, canonical: null, alternates: [], jsonLd: [] };
}

function esc(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** <head> доторх SEO tag-ууд. Бүгд data-seo-той: client солихдоо үүгээр олж устгана. */
export function renderSeoTags(seo: Seo): string {
  const tags = [
    `<title data-seo>${esc(seo.title)}</title>`,
    `<meta data-seo name="description" content="${esc(seo.description)}" />`,
    `<meta data-seo property="og:title" content="${esc(seo.title)}" />`,
    `<meta data-seo property="og:description" content="${esc(seo.description)}" />`,
    `<meta data-seo property="og:type" content="website" />`,
    `<meta data-seo property="og:site_name" content="${BRAND}" />`,
    `<meta data-seo property="og:image" content="${OG_IMAGE}" />`,
    `<meta data-seo name="twitter:card" content="summary_large_image" />`,
  ];
  if (seo.canonical) {
    tags.push(
      `<link data-seo rel="canonical" href="${esc(seo.canonical)}" />`,
      `<meta data-seo property="og:url" content="${esc(seo.canonical)}" />`,
      ...seo.alternates.map((a) => `<link data-seo rel="alternate" hreflang="${a.hreflang}" href="${esc(a.href)}" />`),
    );
  } else {
    tags.push(`<meta data-seo name="robots" content="noindex" />`);
  }
  for (const item of seo.jsonLd) {
    tags.push(`<script data-seo type="application/ld+json">${JSON.stringify(item).replace(/</g, "\\u003c")}</script>`);
  }
  return tags.join("\n    ");
}

/** index.html дахь <!--seo:start-->…<!--seo:end--> хэсгийг тухайн хуудсынхаар солино */
export function injectSeo(html: string, pathname: string): string {
  const seo = getSeo(pathname);
  return html
    .replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, () => renderSeoTags(seo))
    .replace(/<html lang="[^"]*"/, `<html lang="${seo.lang}"`);
}

export function buildSitemap(): string {
  const paths: ((lang: SiteLang) => string)[] = [
    ...(Object.keys(PAGE_SEGMENTS) as PageKey[]).map((k) => (l: SiteLang) => localizedPath(l, k)),
    ...TOURS_2027.map((t) => (l: SiteLang) => tourPath(l, t.slug)),
  ];
  const urls = paths.flatMap((pathFor) =>
    SITE_LANGS.map((lang) => {
      const links = alternatesFor(pathFor)
        .map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${a.href}"/>`)
        .join("\n");
      return `  <url>\n    <loc>${SITE_ORIGIN}${pathFor(lang)}</loc>\n${links}\n  </url>`;
    }),
  );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`;
}
