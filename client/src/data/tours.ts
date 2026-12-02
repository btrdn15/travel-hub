// Аяллын дэлгэрэнгүй контент (маршрут, байр, багтсан зүйл, анхааруулга).
//
// Үнэ, хүний тоо, статус, огнооны дүрэм энд БИШ — shared/tours-2027.ts-д байна.
// Текстийн эх сурвалж: docs/2027/2027-website-content.md (EN / KO / MN).
// `ja` талбаруудыг баримтад байхгүй тул орчуулсан — мэргэжлийн хүнээр шалгуулах.
// `en`/`ja` байхгүй хуучин мөрүүдийг tour-en-by-mn.ts / tour-ja-by-en.ts-ээр орчуулна.

import { TOURS_2027, type TourSlug } from "@shared/tours-2027";

export type LocalizedString = {
  mn: string;
  ko: string;
  en?: string;
  ja?: string;
};

export type ScheduleItem = {
  time: string;
  text: LocalizedString;
};

export type DayPlan = {
  day: number;
  title: LocalizedString;
  subtitle?: LocalizedString;
  schedule: ScheduleItem[];
  overnight?: LocalizedString;
};

export type Tour = {
  slug: TourSlug;
  hero: {
    title: LocalizedString;
    /** Баримтын толгой мөр: хугацаа · хүн · байршил/улирал */
    subtitle: LocalizedString;
    image: string;
    /** 1920px+ for sharp full-width hero; falls back to `image` */
    imageHd?: string;
    imageWebp?: string;
    /** CSS object-position when cover crop should favor part of the frame (e.g. `center top`) */
    imageObjectPosition?: string;
    /** Zoom out hero cover crop so portrait subjects keep headroom (e.g. 0.88) */
    imageObjectScale?: number;
  };
  overview: {
    duration: LocalizedString;
    groupSize: LocalizedString;
    crew?: LocalizedString;
    route?: LocalizedString;
  };
  description: LocalizedString;
  accommodation: LocalizedString;
  /** Хоосон = өдөрчилсөн хөтөлбөр одоохондоо байхгүй (TODO(content)) */
  days: DayPlan[];
  meals?: {
    breakfast: LocalizedString;
    lunch: LocalizedString;
    dinner: LocalizedString;
    special?: LocalizedString;
  };
  highlights?: {
    title: LocalizedString;
    items: LocalizedString[];
  };
  logistics: LocalizedString[];
  included: LocalizedString[];
  excluded: LocalizedString[];
  /** Анхааруулга: загасны хориг, мөсний аюулгүй байдал, wildlife not guaranteed гэх мэт */
  notices: LocalizedString[];
  /** Аялалд хамаарах асуулт хариулт (байхгүй бол хэсэг харагдахгүй) */
  faq?: { q: LocalizedString; a: LocalizedString }[];
};

import birdPhotographyHero from "@assets/bird-photography-hero.jpg";
import birdPhotographyHeroHd from "@assets/bird-photography-hero-1920.jpg";
import birdPhotographyHeroWebp from "@assets/bird-photography-hero-1920.webp";
import nomadicCultureHero from "@assets/nomadic-culture-hero.jpg";
import nomadicCultureHeroHd from "@assets/nomadic-culture-hero-1920.jpg";
import nomadicCultureHeroWebp from "@assets/nomadic-culture-hero-1920.webp";
import freshwaterFishingHero from "@assets/freshwater-fishing-hero.jpg";
import freshwaterFishingHeroHd from "@assets/freshwater-fishing-hero-1920.jpg";
import freshwaterFishingHeroWebp from "@assets/freshwater-fishing-hero-1920.webp";
import winterHuntingHero from "@assets/winter-hunting-hero.png";
import tourPlaceholder from "@assets/tour-placeholder.svg";
import winterFishingHero from "@assets/01_winter_camp_sunrise.png";
import horsebackNomadicHero from "@assets/horseback-nomadic-hero.jpg";
import horsebackNomadicHeroWebp from "@assets/horseback-nomadic-hero.webp";

// ─── Баримтын нийтлэг мөрүүд ─────────────────────────────────────────────

const AIRPORT_TRANSFER_INCLUDED: LocalizedString = {
  en: "Airport pickup / drop-off included on this tour.",
  ko: "공항 픽업·샌딩 포함.",
  mn: "Нисэх буудлын тосолт багтсан.",
  ja: "空港送迎が含まれます。",
};

const INTERNATIONAL_AIRFARE_EXCLUDED: LocalizedString = {
  en: "International airfare excluded.",
  ko: "국제선 제외.",
  mn: "Олон улсын нислэг ороогүй.",
  ja: "国際線航空券は含まれません。",
};

const TRAVEL_INSURANCE_REQUIRED: LocalizedString = {
  en: "Valid travel insurance covering emergency medical care and necessary medical evacuation is mandatory; proof before departure.",
  ko: "응급 의료 및 필요한 의료 이송을 보장하는 여행자 보험이 필수이며 출발 전 증빙이 필요합니다.",
  mn: "Яаралтай эмнэлгийн тусламж, шаардлагатай эмнэлгийн тээвэрлэлтийг хамарсан даатгал заавал шаардана. Аяллаас өмнө баримт ирүүлнэ.",
  ja: "緊急医療および必要な医療搬送を補償する旅行保険への加入が必須です。出発前に証明書をご提出ください。",
};

export const tours: Tour[] = [
  // ─────────────────────────────────────────────────────────────────────
  // Wildlife & Nature Photography (хуучин: bird-photography)
  // Маршрут, 5D4N баримттай таарч байгаа тул өдөр тутмын хөтөлбөрийг үлдээв.
  // Хонох газрыг өдөр тус бүрээр биш, ерөнхийд нь (accommodation) бичив: баримтад аль шөнө гэрт хонохыг заагаагүй.
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "wildlife-photography",
    hero: {
      title: {
        en: "Wildlife & Nature Photography Expedition",
        ko: "야생동물·자연 사진 탐험",
        mn: "Зэрлэг амьтан, байгалийн гэрэл зураг",
        ja: "野生動物・自然写真エクスペディション",
      },
      subtitle: {
        en: "5 days / 4 nights · 3–8 travelers · June 16–20 & August 18–22, 2027",
        ko: "4박 5일 · 3–8명 · 2027년 6월 16~20일 / 8월 18~22일",
        mn: "5 өдөр / 4 шөнө · 3–8 хүн · 2027.06.16–20 / 2027.08.18–22",
        ja: "5日間 / 4泊 · 3〜8名 · 2027年6月16〜20日 / 8月18〜22日",
      },
      image: birdPhotographyHero,
      imageHd: birdPhotographyHeroHd,
      imageWebp: birdPhotographyHeroWebp,
      imageObjectPosition: "center 32%",
    },
    overview: {
      duration: { mn: "5 өдөр / 4 шөнө", ko: "4박 5일", en: "5 days / 4 nights", ja: "5日間 / 4泊" },
      groupSize: { mn: "3–8 хүн", ko: "3–8명", en: "3–8 travelers", ja: "3〜8名" },
      crew: {
        mn: "Мэргэжлийн шувуу судлаач, Хөтөч + Жолооч + Тогооч",
        ko: "전문 조류학자, 가이드 + 운전기사 + 요리사",
        en: "Professional Ornithologist, Guide + Driver + Chef",
      },
      route: {
        en: "Ulaanbaatar → Süm Khökh Bürd → Erdenesant → Jargalant → Bayan Nuur → Ulaanbaatar",
        ko: "울란바토르 → 숨 후흐 부르드 → 에르데네산트 → 자르갈란트 → 바얀 호수 → 울란바토르",
        mn: "Улаанбаатар → Сүм Хөх Бүрд → Эрдэнэсант → Жаргалант → Баян нуур → Улаанбаатар",
        ja: "ウランバートル → スム・フフ・ブルド → エルデネサント → ジャルガラント → バヤン湖 → ウランバートル",
      },
    },
    description: {
      mn: "Говь хээр, намагт нуур, ой модод зэрэг Монголын ховор нандин шувуудын гэрэл зургийг хальснаа буулгах 5 өдрийн аялал. Мэргэжлийн шувуу судлаач, хөтчийн хамт нар мандах, жаргах үед ховор болон онцгой агшинг зургийн цомогтоо нэмэх боломжтой.",
      ko: "고비 초원, 습지 호수, 숲 속 나무 등 몽골의 희귀하고 소중한 조류 사진을 렌즈에 담는 5일 여정. 전문 조류학자와 가이드가 함께 일출·일몰 때 희귀하고 특별한 순간을 사진 앨범에 담을 수 있습니다.",
      en: "A five-day journey capturing Mongolia's rare and precious birds on camera—from Gobi steppe and wetland lakes to forest woodland. With a professional ornithologist and guide, add rare and special moments to your photo album at sunrise and sunset.",
    },
    accommodation: {
      en: "Three nights in tents and one night in a ger camp.",
      ko: "텐트 3박, 게르 캠프 1박.",
      mn: "3 шөнө майхан, 1 шөнө гэр бааз.",
      ja: "テント泊3泊、ゲルキャンプ泊1泊。",
    },
    days: [
      {
        day: 1,
        title: {
          mn: "Улаанбаатар → Сүм Хөх Бүрд",
          ko: "울란바토르 → 숨 후흐 부르드",
          en: "Ulaanbaatar → Süm Khökh Bürd",
          ja: "ウランバートル → スム・フフ・ブルド",
        },
        subtitle: {
          mn: "Говь хээр, намгийн шувууд",
          ko: "고비 초원과 습지 조류",
        },
        schedule: [
          {
            time: "Өглөө",
            text: {
              mn: "Улаанбаатараас хөдөлнө. \"Хөх бүрд\" жуулчны баазад ирнэ.",
              ko: "울란바토르에서 출발. \"숨 훕 부르드\" 관광기지 도착.",
              en: "Depart from Ulaanbaatar and arrive at the \"Khokh Burd\" tourist base.",
            },
          },
          {
            time: "Үд",
            text: {
              mn: "Өдрийн хоол (Жуулчны баазад). Амралт, бэлтгэл.",
              ko: "점심 식사 (관광기지). 휴식 및 장비 준비.",
              en: "Lunch at the base. Rest and equipment preparation.",
            },
          },
          {
            time: "Орой",
            text: {
              mn: "Говь хээрийн болон цөөрмийн шувуудын зураг авах. Оройн хоол (Жуулчны баазад).",
              ko: "초원 및 습지 조류 촬영. 저녁 식사 (관광기지).",
              en: "Photograph steppe and wetland birds. Dinner at the base.",
            },
          },
          {
            time: "Шөнө",
            text: {
              mn: "Одон орны гэрэл зураг (оддын зураг) авах.",
              ko: "야간 별 촬영.",
              en: "Astrophotography and star trail shooting.",
            },
          },
        ],
      },
      {
        day: 2,
        title: {
          mn: "Сүм Хөх Бүрд → Эрдэнэсант",
          ko: "숨 후흐 부르드 → 에르데네산트",
          en: "Süm Khökh Bürd → Erdenesant",
          ja: "スム・フフ・ブルド → エルデネサント",
        },
        subtitle: { mn: "Хээр тал, малчин айл", ko: "초원과 유목민 가정", en: "Open Steppe & Nomadic Family" },
        schedule: [
          {
            time: "Өглөө",
            text: {
              mn: "Үүр цайх үеийн зураглал, говь хээрийн шувууд. Өглөөний цай. Төв аймаг, Бүрэн сум руу хөдөлнө (120 км). Замдаа шувуу харах 1–2 зогсолттой.",
              ko: "새벽 촬영, 초원 조류. 아침 식사. 투브 아이막 부렌 솜으로 이동 (120km). 도중 1–2회 조류 관찰.",
              en: "Dawn photography and Gobi steppe birds. Breakfast. Drive to Tuv Province, Buren Soum (120 km) with 1–2 birdwatching stops en route.",
            },
          },
          {
            time: "Үд",
            text: {
              mn: "Бүрэн сумын орчим хээрийн өдрийн хоол.",
              ko: "부렌 솜 근처 들판 점심.",
              en: "Picnic lunch near Buren Soum.",
            },
          },
          {
            time: "Үдээс хойш",
            text: {
              mn: "Эрдэнэсант суманд ирж малчин айлд зочилж, хөнгөн цайлна. Малчны хот, ахуй амьдралын зураг авах. Ойр орчимд шувуу ажиглах.",
              ko: "에르덴산트 도착, 유목민 가정 방문 후 차 한잔. 유목민 일상 촬영 및 주변 조류 관찰.",
              en: "Arrive in Erdene Santi Soum; visit a nomadic family and enjoy tea. Photograph nomadic daily life and observe nearby birds.",
            },
          },
          {
            time: "Орой",
            text: {
              mn: "Оройн хоол (Малчин айлын уламжлалт монгол хоол).",
              ko: "저녁 식사 (전통 몽골 가정식).",
              en: "Dinner (traditional Mongolian meal at a nomadic home).",
            },
          },
        ],
      },
      {
        day: 3,
        title: {
          mn: "Эрдэнэсант → Жаргалант",
          ko: "에르덴산트 → 자르갈란트",
        },
        subtitle: { mn: "Баян-Уул ойн бүс", ko: "바얀-올 산림 지대", en: "Bayan-Uul Forest Region" },
        schedule: [
          {
            time: "Өглөө",
            text: {
              mn: "Өндөр хад асгаар нутаглах махчин шувууд (Тас, Ёл) зураг авах. Өглөөний цай. Цэцэрлэг хот руу хөдөлнө.",
              ko: "절벽 맹금류 (Cinereous Vulture, Lammergeier) 촬영. 아침 식사. 체체를렉 시로 이동.",
              en: "Photograph cliff-dwelling raptors (Cinereous Vulture, Lammergeier, etc.). Breakfast. Drive to Tsetserleg city.",
              ja: "断崖に棲む猛禽類（クロハゲワシ、ヒゲワシなど）を撮影。朝食。ツェツェルレグ市へ移動。",
            },
          },
          {
            time: "Үд",
            text: {
              mn: "Өдрийн хоол (Цэцэрлэг хотод).",
              ko: "점심 식사 (체체를렉).",
              en: "Lunch in Tsetserleg.",
            },
          },
          {
            time: "Үдээс хойш",
            text: {
              mn: "Жаргалант суманд ирнэ. Ойн шувуудын зураг авах.",
              ko: "자르갈란트 도착. 산림 조류 촬영.",
              en: "Arrive in Jargalant Soum. Photograph forest birds.",
              ja: "ジャルガラント・スームに到着。森林の野鳥を撮影します。",
            },
          },
          {
            time: "Орой",
            text: {
              mn: "Оройн хоол.",
              ko: "저녁 식사.",
              en: "Dinner.",
              ja: "夕食。",
            },
          },
          {
            time: "Шөнө",
            text: {
              mn: "Гэрэл зургийн талаар ярилцлага, дүгнэлт.",
              ko: "사진 리뷰 및 피드백 세션.",
              en: "Photo review and feedback session.",
            },
          },
        ],
      },
      {
        day: 4,
        title: {
          mn: "Жаргалант → Баян нуур",
          ko: "자르갈란트 → 바얀 누르",
        },
        subtitle: { mn: "Ой моддоос намагт нуур луу", ko: "숲에서 습지 호수로", en: "From forest woodland to wetland lake" },
        schedule: [
          {
            time: "Өглөө",
            text: {
              mn: "Үүр цайх үеийн ойн зураг авалт. Өглөөний цай. Баян нуур луу хөдөлнө.",
              ko: "새벽 산림 촬영. 아침 식사. 바얀 누르로 이동.",
              en: "Dawn forest photography. Breakfast. Drive to Bayan Nuur.",
            },
          },
          {
            time: "Үд",
            text: {
              mn: "Баян нуурт ирж, хээрийн өдрийн хоол идэх.",
              ko: "바얀 누르 도착, 야외 점심.",
              en: "Arrive at Bayan Nuur and enjoy an outdoor lunch.",
            },
          },
          {
            time: "Үдээс хойш",
            text: {
              mn: "Намгархаг газар болон хээрийн шувуудын зураг авах.",
              ko: "습지 및 초원 조류 촬영.",
              en: "Photograph wetland and steppe birds.",
            },
          },
          {
            time: "Орой",
            text: {
              mn: "Нар жаргах үеийн шувууны зураг авалт. Оройн хоол (Хээрийн).",
              ko: "황혼녘 조류 촬영. 저녁 식사 (야외).",
              en: "Sunset bird photography. Dinner outdoors.",
            },
          },
        ],
      },
      {
        day: 5,
        title: {
          mn: "Сүүлчийн зураг авалт → Улаанбаатар",
          ko: "마지막 촬영 → 울란바토르",
        },
        subtitle: { mn: "Нар мандах · буцах өдөр", ko: "일출 촬영 · 귀환", en: "Sunrise · Return Day" },
        schedule: [
          {
            time: "Өглөө",
            text: {
              mn: "Нар мандах үеийн сүүлчийн зураг авалт. Өглөөний цай (Хээрийн). Улаанбаатар руу хөдөлнө.",
              ko: "일출 마지막 촬영. 아침 식사 (야외). 울란바토르로 출발.",
              en: "Final sunrise photography session. Breakfast outdoors. Drive to Ulaanbaatar.",
            },
          },
          {
            time: "Үд",
            text: {
              mn: "Лүн суманд өдрийн хоол.",
              ko: "런 솜에서 점심.",
              en: "Lunch in Lun Soum.",
            },
          },
          {
            time: "Үдээс хойш",
            text: {
              mn: "Улаанбаатарт ирж аялал өндөрлөнө. Шууд нисэх хүмүүсийг нисэх буудалд хүргэнэ.",
              ko: "울란바토르 도착, 투어 종료. 직항 이용 손님은 공항까지 모셔다 드립니다.",
              en: "Arrive in Ulaanbaatar and conclude the tour. Direct-flight guests are transferred to the airport.",
            },
          },
        ],
      },
    ],
    meals: {
      breakfast: { mn: "Өндөг, талх, цай, кофе", ko: "계란, 빵, 차, 커피", en: "Eggs, bread, tea, and coffee" },
      lunch: { mn: "Хээрийн пикник (Сэндвич, бэлэн хоол, зууш)", ko: "야외 피크닉 (샌드위치, 즉석 식사, 스낵)", en: "Outdoor picnic (sandwiches, ready meals, snacks)" },
      dinner: { mn: "Хонины болон үхрийн махан хуурга, шарсан мах, шөл", ko: "양고기 및 소고기 볶음, 구이, 수프", en: "Lamb and beef stir-fry, grilled meat, and soup" },
      special: {
        mn: "2 дахь өдөр малчин айлд уламжлалт монгол хоол",
        ko: "2일째 유목민 가정에서 전통 몽골 가정식",
      },
    },
    highlights: {
      title: { mn: "Гол зорилтот шувууд", ko: "주요 관찰 조류", en: "Target Species" },
      items: [
        { mn: "Бүргэд (Golden Eagle), Хээрийн бүргэд (Steppe Eagle)", ko: "검독수리, 초원독수리", en: "Golden Eagle, Steppe Eagle" },
        { mn: "Тас (Cinereous Vulture), Ёл (Lammergeier)", ko: "독수리, 수염수리", en: "Cinereous Vulture, Lammergeier" },
        { mn: "Ахууна (Upland Buzzard)", ko: "큰말똥가리", en: "Upland Buzzard" },
        { mn: "Тоншуул (Хар, Саарал, Цагаан нуруутай)", ko: "딱따구리 (검은, 회색, 흰등)", en: "Woodpeckers (Black, Grey, White-backed)" },
        { mn: "Хөх бух (Willow Tit), Улаан хошуут жунгаа (Red-billed Chough)", ko: "버들박새, 붉은부리까마귀", en: "Willow Tit, Red-billed Chough" },
        { mn: "Болжмор (Larks & Buntings)", ko: "종다리류 및 멧새류", en: "Larks & Buntings" },
        { mn: "Усны шувууд (Нугас, Галуу, Тогоруу — улирлаас хамаарна)", ko: "수금류 (오리, 거위, 두루미 — 계절에 따라)", en: "Waterfowl (Ducks, Geese, Cranes — seasonal)" },
      ],
    },
    logistics: [
      { mn: "4WD бартаат замын автомашинаар аялна.", ko: "4WD 오프로드 차량으로 이동.", en: "Travel by 4WD off-road vehicle." },
      { mn: "Хээрийн хоногуудад кэмпийн тоног төхөөрөмж бэлэн байна.", ko: "야외 숙박 시 캠핑 장비 완비.", en: "Full camping equipment provided for outdoor nights." },
      { mn: "Мэргэжлийн шувуу судлаач, хөтөч болон хээрийн тогооч ажиллана.", ko: "전문 조류학자, 가이드와 야외 요리사 동행.", en: "Professional ornithologist, guide and field chef included." },
    ],
    included: [
      AIRPORT_TRANSFER_INCLUDED,
      {
        mn: "Аялал эхлэхээс өмнө онгоцны билет захиалахад туслалцаа үзүүлнэ (Билетээ өөрсдөө авна).",
        ko: "출발 전 항공권 예약 지원 (항공권은 본인이 직접 구매).",
      },
      { mn: "Бүх дотоодын тээвэр, байр, хоол.", ko: "모든 국내 교통, 숙박, 식사.", en: "All domestic transport, accommodation, and meals." },
      { mn: "Мэргэжлийн хөтөч, тогооч.", ko: "전문 가이드 및 요리사.", en: "Professional guide and chef." },
    ],
    excluded: [
      INTERNATIONAL_AIRFARE_EXCLUDED,
      {
        mn: "Аялал эхлэхээс өмнөх болон дууссаны дараах хотын зочид буудлын зардал.",
        ko: "투어 전후 도시 호텔 비용.",
      },
      { mn: "Хувийн зардлууд.", ko: "개인 비용.", en: "Personal expenses." },
      TRAVEL_INSURANCE_REQUIRED,
    ],
    notices: [
      {
        en: "Wildlife sightings are not guaranteed.",
        ko: "야생동물 관찰은 보장되지 않습니다.",
        mn: "Зэрлэг амьтан үзэгдэхийг баталгаажуулахгүй.",
        ja: "野生動物の観察は保証されません。",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Summer Freshwater Fishing (хуучин: kherlen-fishing)
  // Хуучин хөтөлбөр 3 өдөр / 2 шөнө байсан — баримт 4 өдөр / 3 шөнө, байшин,
  // бугын аж ахуй гэж заасан тул зөрчилдөж байна. Хуучин өдрүүдийг хасав.
  // TODO(content): 4 өдрийн өдөрчилсөн хөтөлбөр, хоолны цэс.
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "summer-fishing",
    hero: {
      title: {
        en: "Summer Freshwater Fishing Expedition",
        ko: "여름 민물낚시 탐험",
        mn: "Зуны цэнгэг усны загасчлал",
        ja: "夏の淡水釣りエクスペディション",
      },
      subtitle: {
        en: "4 days / 3 nights · 1–6 travelers · Kherlen River / Mungunmorit",
        ko: "3박 4일 · 1–6명 · 헤를렌강 / 뭉근모리트",
        mn: "4 өдөр / 3 шөнө · 1–6 хүн · Хэрлэн / Мөнгөнморьт",
        ja: "4日間 / 3泊 · 1〜6名 · ヘルレン川 / ムングンモリト",
      },
      image: freshwaterFishingHero,
      imageHd: freshwaterFishingHeroHd,
      imageWebp: freshwaterFishingHeroWebp,
    },
    overview: {
      duration: { mn: "4 өдөр / 3 шөнө", ko: "3박 4일", en: "4 days / 3 nights", ja: "4日間 / 3泊" },
      groupSize: { mn: "1–6 хүн", ko: "1–6명", en: "1–6 travelers", ja: "1〜6名" },
      crew: {
        en: "Fishing guide, interpreter, driver and cook",
        ko: "낚시 가이드, 통역, 운전기사, 요리사",
        mn: "Загасчлалын хөтөч, орчуулагч, жолооч, тогооч",
        ja: "釣りガイド、通訳、ドライバー、料理人",
      },
      route: {
        en: "Kherlen River / Mungunmorit",
        ko: "헤를렌강 / 뭉근모리트",
        mn: "Хэрлэн / Мөнгөнморьт",
        ja: "ヘルレン川 / ムングンモリト",
      },
    },
    description: {
      en: "Fishing guide, interpreter, driver and cook; cabin accommodation and planned deer-farm visit. Fishing subject to law and permits. Not operated March 22–June 22.",
      ko: "낚시 가이드, 통역, 운전기사, 요리사 동행. 캐빈 숙박과 사슴 농장 방문 예정. 현지 법규와 허가에 따르며 3월 22일~6월 22일 운영하지 않습니다.",
      mn: "Загасчлалын хөтөч, орчуулагч, жолооч, тогоочтой. Байшинд байрлах, бугын аж ахуй үзэхээр төлөвлөсөн. Хууль, зөвшөөрөл, хориг мөрдөнө. 3-р сарын 22–6-р сарын 22-нд ажиллахгүй.",
      ja: "釣りガイド、通訳、ドライバー、料理人が同行。キャビン泊、鹿牧場の見学を予定しています。釣りは法令と許可に従います。3月22日〜6月22日は催行しません。",
    },
    accommodation: {
      en: "Cabin accommodation.",
      ko: "캐빈 숙박.",
      mn: "Байшинд байрлана.",
      ja: "キャビン泊。",
    },
    days: [],
    logistics: [],
    included: [
      AIRPORT_TRANSFER_INCLUDED,
      {
        en: "Fishing guide, interpreter, driver and cook.",
        ko: "낚시 가이드, 통역, 운전기사, 요리사 동행.",
        mn: "Загасчлалын хөтөч, орчуулагч, жолооч, тогооч.",
        ja: "釣りガイド、通訳、ドライバー、料理人の同行。",
      },
      {
        en: "Cabin accommodation and planned deer-farm visit.",
        ko: "캐빈 숙박과 사슴 농장 방문 예정.",
        mn: "Байшинд байрлах, бугын аж ахуй үзэх (төлөвлөсөн).",
        ja: "キャビン泊と鹿牧場の見学（予定）。",
      },
    ],
    excluded: [INTERNATIONAL_AIRFARE_EXCLUDED, TRAVEL_INSURANCE_REQUIRED],
    notices: [
      {
        en: "Fishing subject to law and permits. Not operated March 22–June 22.",
        ko: "현지 법규와 허가에 따르며 3월 22일~6월 22일 운영하지 않습니다.",
        mn: "Хууль, зөвшөөрөл, хориг мөрдөнө. 3-р сарын 22–6-р сарын 22-нд ажиллахгүй.",
        ja: "釣りは法令と許可に従います。3月22日〜6月22日は催行しません。",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Winter Ice Fishing — ШИНЭ аялал (2027)
  // TODO(content): өдөрчилсөн хөтөлбөр, байршил, багийн бүрэлдэхүүн, хоол.
  // TODO(content: real winter ice fishing photo) — одоогоор neutral placeholder.
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "winter-ice-fishing",
    hero: {
      title: {
        en: "Winter Ice Fishing Expedition",
        ko: "겨울 얼음낚시 탐험",
        mn: "Өвлийн мөсөн загасчлал",
        ja: "冬の氷上釣りエクスペディション",
      },
      subtitle: {
        en: "4 days / 3 nights · 1–6 travelers · December–February",
        ko: "3박 4일 · 1–6명 · 12월~2월",
        mn: "4 өдөр / 3 шөнө · 1–6 хүн · 12–2-р сар",
        ja: "4日間 / 3泊 · 1〜6名 · 12月〜2月",
      },
      // TODO(content: real winter ice fishing photo)
      image: winterFishingHero,
    },
    overview: {
      duration: { mn: "4 өдөр / 3 шөнө", ko: "3박 4일", en: "4 days / 3 nights", ja: "4日間 / 3泊" },
      groupSize: { mn: "1–6 хүн", ko: "1–6명", en: "1–6 travelers", ja: "1〜6名" },
      crew: {
        en: "Local support team",
        ko: "현지 전문 인력",
        mn: "Орон нутгийн мэргэжлийн баг",
        ja: "現地サポートチーム",
      },
    },
    description: {
      en: "Ice fishing with local support and heated cabin accommodation. Operates only when ice, weather and legal conditions are safe.",
      ko: "현지 전문 인력과 난방 캐빈 숙박을 포함하는 겨울 낚시 여행. 얼음 안전, 날씨 및 관련 법규에 따라 운영합니다.",
      mn: "Мэргэжлийн багтай, дулаан байранд байрлах өвлийн аялал. Мөсний аюулгүй байдал, цаг агаар, загасчлалын дүрмээс хамаарна.",
      ja: "現地サポートチームと暖房付きキャビン泊の氷上釣り。氷、天候、法的条件が安全な場合にのみ催行します。",
    },
    accommodation: {
      en: "Heated cabin accommodation.",
      ko: "난방 캐빈 숙박.",
      mn: "Дулаан байранд байрлана.",
      ja: "暖房付きキャビン泊。",
    },
    days: [],
    logistics: [],
    included: [
      AIRPORT_TRANSFER_INCLUDED,
      {
        en: "Local support team and heated cabin accommodation.",
        ko: "현지 전문 인력과 난방 캐빈 숙박.",
        mn: "Орон нутгийн мэргэжлийн баг, дулаан байр.",
        ja: "現地サポートチームと暖房付きキャビン泊。",
      },
    ],
    excluded: [INTERNATIONAL_AIRFARE_EXCLUDED, TRAVEL_INSURANCE_REQUIRED],
    notices: [
      {
        en: "Operates only when ice, weather and legal conditions are safe.",
        ko: "얼음 안전, 날씨 및 관련 법규에 따라 운영합니다.",
        mn: "Мөсний аюулгүй байдал, цаг агаар, загасчлалын дүрмээс хамаарна.",
        ja: "氷、天候、法的条件が安全な場合にのみ催行します。",
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Nomadic Culture Experience (хуучин: arburd-gobi)
  // Хуучин хөтөлбөрт 3 дахь шөнө Улаанбаатарын зочид буудалд хонодог байсан —
  // баримт "2 шөнө гэр бааз, 1 шөнө малчин айлд" гэж заасан тул зөрчилдөж байна.
  // Хуучин өдрүүдийг хасав (git түүхэд байгаа).
  // TODO(content): баримттай нийцсэн 4 өдрийн хөтөлбөр, хоолны цэс, багийн бүрэлдэхүүн, улирал.
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "nomadic-culture",
    hero: {
      title: {
        en: "Nomadic Culture Experience",
        ko: "몽골 유목 문화 체험",
        mn: "Нүүдлийн соёлын аялал",
        ja: "遊牧文化体験",
      },
      subtitle: {
        en: "4 days / 3 nights · 1–6 travelers · Arburd",
        ko: "3박 4일 · 1–6명 · 아르부르드",
        mn: "4 өдөр / 3 шөнө · 1–6 хүн · Ар бүрд",
        ja: "4日間 / 3泊 · 1〜6名 · アルブルド",
      },
      image: nomadicCultureHero,
      imageHd: nomadicCultureHeroHd,
      imageWebp: nomadicCultureHeroWebp,
    },
    overview: {
      duration: { mn: "4 өдөр / 3 шөнө", ko: "3박 4일", en: "4 days / 3 nights", ja: "4日間 / 3泊" },
      groupSize: { mn: "1–6 хүн", ko: "1–6명", en: "1–6 travelers", ja: "1〜6名" },
      route: { en: "Arburd", ko: "아르부르드", mn: "Ар бүрд", ja: "アルブルド" },
    },
    description: {
      en: "Visit a nomadic family and discover traditional rural life. Two nights in ger camp and one night with a local family, subject to host availability.",
      ko: "유목민 가족을 만나 전통 생활을 체험합니다. 게르 캠프 2박, 현지 가족 숙박 1박(수용 가능 여부에 따라 조정).",
      mn: "Малчин айлд зочилж нүүдэлчдийн ахуйтай танилцана. 2 шөнө гэр бааз, 1 шөнө малчин айлд (хүлээн авах боломжид нийцүүлнэ).",
      ja: "遊牧民の家族を訪ね、伝統的な暮らしに触れます。ゲルキャンプ2泊、現地家庭に1泊（受け入れ状況により調整）。",
    },
    accommodation: {
      en: "Two nights in ger camp and one night with a local family, subject to host availability.",
      ko: "게르 캠프 2박, 현지 가족 숙박 1박(수용 가능 여부에 따라 조정).",
      mn: "2 шөнө гэр бааз, 1 шөнө малчин айлд (хүлээн авах боломжид нийцүүлнэ).",
      ja: "ゲルキャンプ2泊、現地家庭に1泊（受け入れ状況により調整）。",
    },
    days: [],
    logistics: [],
    included: [AIRPORT_TRANSFER_INCLUDED],
    excluded: [INTERNATIONAL_AIRFARE_EXCLUDED, TRAVEL_INSURANCE_REQUIRED],
    notices: [],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Mongolian Horseback & Nomadic Life Experience (2026-11-29 баримт)
  // EN текст баримтаас. KO / MN / JA орчуулсан — мэргэжлийн хүнээр шалгуулах.
  // Хөтөлбөр "санал болгож буй" (proposed) — 2027 огноо, эцсийн маршрут бэлтгэгдэж байна.
  // TODO(content): жинхэнэ гэрэл зураг (одоогийнх нь сурталчилгааны постероос тайрсан).
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "horseback-nomadic",
    hero: {
      title: {
        en: "Mongolian Horseback & Nomadic Life Experience",
        ko: "몽골 승마 & 유목 생활 체험",
        mn: "Морин аялал ба нүүдэлчдийн ахуй",
        ja: "モンゴル乗馬＆遊牧生活体験",
      },
      subtitle: {
        en: "5 days / 4 nights · Small group: 4–6 guests · June–September 2027",
        ko: "4박 5일 · 소규모 4–6명 · 2027년 6월~9월",
        mn: "5 өдөр / 4 шөнө · Жижиг бүлэг: 4–6 хүн · 2027 оны 6–9-р сар",
        ja: "5日間 / 4泊 · 少人数4〜6名 · 2027年6月〜9月",
      },
      image: horsebackNomadicHero,
      imageWebp: horsebackNomadicHeroWebp,
      imageObjectPosition: "center 40%",
    },
    overview: {
      duration: { mn: "5 өдөр / 4 шөнө", ko: "4박 5일", en: "5 days / 4 nights", ja: "5日間 / 4泊" },
      groupSize: { mn: "4–6 хүн", ko: "4–6명", en: "4–6 guests", ja: "4〜6名" },
      crew: {
        en: "English-speaking guide, driver & professional local horse guides",
        ko: "영어 가이드, 전용 기사, 전문 현지 말 가이드",
        mn: "Англи хэлтэй хөтөч, жолооч, орон нутгийн мэргэжлийн адуучин",
        ja: "英語ガイド、専属ドライバー、現地のプロ乗馬ガイド",
      },
      route: {
        en: "Departure & return: Ulaanbaatar · Tour language: English",
        ko: "출발·도착: 울란바토르 · 진행 언어: 영어",
        mn: "Улаанбаатараас хөдөлж, Улаанбаатарт буцна · Аяллын хэл: англи",
        ja: "発着: ウランバートル · ツアー言語: 英語",
      },
    },
    description: {
      en: "Rare Mongolia. Real Experience. Discover the real Mongolia through an unforgettable five-day journey combining horseback riding, breathtaking natural landscapes, and authentic nomadic culture. Explore vast grasslands, scenic mountains, peaceful river valleys and traditional countryside; meet local herder families, enjoy traditional Mongolian cuisine, and discover the deep connection between Mongolian people, horses and nature. Our small-group approach offers a more personal and authentic experience, away from crowded tourist destinations.",
      ko: "희귀한 몽골, 진짜 경험. 승마, 숨 막히는 자연 풍경, 진정한 유목 문화를 하나로 묶은 잊지 못할 5일 여정으로 진짜 몽골을 만나 보세요. 광활한 초원, 아름다운 산, 고요한 강 계곡과 전통적인 시골 풍경을 탐험하고, 현지 유목민 가족을 만나 전통 몽골 음식을 맛보며 몽골 사람과 말, 자연 사이의 깊은 유대를 느껴 보세요. 붐비는 관광지를 벗어난 소규모 여행으로 더욱 개인적이고 진정성 있는 경험을 제공합니다.",
      mn: "Ховор Монгол. Жинхэнэ туршлага. Морин аялал, үзэсгэлэнт байгаль, жинхэнэ нүүдэлчин соёлыг хослуулсан мартагдашгүй 5 өдрийн аяллаар бодит Монголыг нээгээрэй. Уудам тал, сүрлэг уулс, намуухан голын хөндий, уламжлалт хөдөө нутгаар аялж, малчин айлуудтай танилцан, монгол үндэсний хоол амтлан, монгол хүн, морь, байгалийн гүн холбоог мэдрэх болно. Жижиг бүлгийн аялал нь хөл хөдөлгөөн ихтэй газраас хол, илүү хувийн, жинхэнэ туршлагыг санал болгоно.",
      ja: "希少なモンゴル、本物の体験。乗馬、息をのむ自然、本物の遊牧文化を組み合わせた忘れられない5日間の旅で、本当のモンゴルを発見してください。広大な草原、美しい山々、静かな川の谷、伝統的な田園地帯を巡り、地元の遊牧民家族と出会い、伝統的なモンゴル料理を味わい、モンゴルの人々と馬、自然との深いつながりに触れます。混雑した観光地から離れた少人数制で、よりパーソナルで本物の体験をお届けします。",
    },
    accommodation: {
      en: "Four nights in traditional Mongolian gers and countryside accommodation. Specific arrangements will be confirmed before booking.",
      ko: "전통 몽골 게르 및 시골 숙소 4박. 구체적인 숙소는 예약 전에 확정됩니다.",
      mn: "Уламжлалт монгол гэр болон хөдөөний байранд 4 шөнө. Тодорхой байрыг захиалгаас өмнө баталгаажуулна.",
      ja: "伝統的なモンゴルのゲルと田園地帯の宿泊施設で4泊。具体的な手配はご予約前に確定します。",
    },
    days: [
      {
        day: 1,
        title: {
          en: "Journey into the Mongolian Countryside",
          ko: "몽골 시골로의 여정",
          mn: "Монголын хөдөө рүү аялах нь",
          ja: "モンゴルの田園地帯へ",
        },
        schedule: [
          {
            time: "Өдөр",
            text: {
              en: "Depart from Ulaanbaatar and travel into the beautiful Mongolian countryside. Meet local hosts, enjoy traditional Mongolian food, and settle into your accommodation.",
              ko: "울란바토르를 출발해 아름다운 몽골 시골로 이동합니다. 현지 호스트를 만나 전통 몽골 음식을 즐기고 숙소에 짐을 풉니다.",
              mn: "Улаанбаатараас хөдөлж, Монголын үзэсгэлэнт хөдөө рүү аялна. Хүлээн авагч айлтай танилцаж, уламжлалт монгол хоол амтлаад байрандаа буудаллана.",
              ja: "ウランバートルを出発し、美しいモンゴルの田園地帯へ。地元のホストと出会い、伝統的なモンゴル料理を楽しみ、宿泊先に落ち着きます。",
            },
          },
        ],
      },
      {
        day: 2,
        title: {
          en: "Discover Mongolian Horses and Nomadic Culture",
          ko: "몽골 말과 유목 문화 알아보기",
          mn: "Монгол адуу, нүүдлийн соёлтой танилцах",
          ja: "モンゴルの馬と遊牧文化を知る",
        },
        schedule: [
          {
            time: "Өдөр",
            text: {
              en: "Meet your professional local horse guides and learn about Mongolia's traditional horse culture. Enjoy a guided horseback experience suited to your riding experience and discover the everyday life of local herder families.",
              ko: "전문 현지 말 가이드를 만나 몽골의 전통 말 문화를 배웁니다. 승마 경험에 맞춘 가이드 승마를 즐기고 현지 유목민 가족의 일상을 체험합니다.",
              mn: "Орон нутгийн мэргэжлийн адуучидтай танилцаж, монголчуудын уламжлалт морин соёлын талаар мэдэж авна. Морь унах туршлагад тань тохирсон хөтөчтэй морин аялал хийж, малчин айлын өдөр тутмын амьдралтай танилцана.",
              ja: "現地のプロ乗馬ガイドと出会い、モンゴル伝統の馬文化を学びます。乗馬経験に合わせたガイド付き乗馬を楽しみ、地元の遊牧民家族の日常に触れます。",
            },
          },
        ],
      },
      {
        day: 3,
        title: {
          en: "Horseback Riding and Nature Exploration",
          ko: "승마와 자연 탐험",
          mn: "Морин аялал ба байгалийн аялал",
          ja: "乗馬と自然探訪",
        },
        schedule: [
          {
            time: "Өдөр",
            text: {
              en: "Explore Mongolia's scenic countryside through a guided horseback journey. Discover open grasslands, mountain landscapes, and peaceful river valleys.",
              ko: "가이드와 함께하는 승마로 몽골의 아름다운 시골을 탐험합니다. 탁 트인 초원, 산악 풍경, 고요한 강 계곡을 만납니다.",
              mn: "Хөтөчтэй морин аяллаар Монголын үзэсгэлэнт хөдөөг аялна. Уудам тал, уулын байгаль, намуухан голын хөндийг үзнэ.",
              ja: "ガイド付きの乗馬でモンゴルの美しい田園地帯を巡ります。開けた草原、山岳風景、静かな川の谷を発見します。",
            },
          },
        ],
      },
      {
        day: 4,
        title: {
          en: "Authentic Nomadic Life Experience",
          ko: "진정한 유목 생활 체험",
          mn: "Жинхэнэ нүүдэлчин ахуйн туршлага",
          ja: "本物の遊牧生活体験",
        },
        schedule: [
          {
            time: "Өдөр",
            text: {
              en: "Spend time with local herder families and discover their traditions, hospitality, and everyday activities. Enjoy traditional Mongolian food, cultural experiences, photography, and time to appreciate the surrounding nature.",
              ko: "현지 유목민 가족과 시간을 보내며 그들의 전통, 환대, 일상 활동을 체험합니다. 전통 몽골 음식, 문화 체험, 사진 촬영을 즐기고 주변 자연을 감상합니다.",
              mn: "Малчин айлуудтай цагийг өнгөрөөж, тэдний уламжлал, зочломтгой зан, өдөр тутмын ажилтай танилцана. Уламжлалт монгол хоол, соёлын туршлага, гэрэл зураг авах, эргэн тойрны байгалиа сайхан өнгөрүүлэх цаг гарна.",
              ja: "地元の遊牧民家族と過ごし、その伝統、おもてなし、日々の営みに触れます。伝統的なモンゴル料理、文化体験、写真撮影を楽しみ、周囲の自然をゆっくり味わいます。",
            },
          },
        ],
      },
      {
        day: 5,
        title: {
          en: "Return to Ulaanbaatar",
          ko: "울란바토르로 귀환",
          mn: "Улаанбаатар руу буцах",
          ja: "ウランバートルへ帰着",
        },
        schedule: [
          {
            time: "Өдөр",
            text: {
              en: "Enjoy your final morning in the Mongolian countryside before returning to Ulaanbaatar with unforgettable memories of Mongolia's landscapes, horses, and nomadic culture.",
              ko: "몽골 시골에서의 마지막 아침을 즐긴 뒤, 몽골의 풍경과 말, 유목 문화에 대한 잊지 못할 추억을 안고 울란바토르로 돌아갑니다.",
              mn: "Хөдөөд сүүлчийн өглөөгөө өнгөрөөгөөд Монголын байгаль, адуу, нүүдлийн соёлын мартагдашгүй дурсамжтайгаар Улаанбаатар руу буцна.",
              ja: "モンゴルの田園で最後の朝を過ごし、モンゴルの風景、馬、遊牧文化の忘れられない思い出とともにウランバートルへ戻ります。",
            },
          },
        ],
      },
    ],
    highlights: {
      title: { en: "Tour highlights", ko: "여행 하이라이트", mn: "Аяллын онцлох зүйлс", ja: "ツアーのハイライト" },
      items: [
        { en: "Discover Mongolia's magnificent natural landscapes.", ko: "몽골의 장엄한 자연 경관을 만납니다.", mn: "Монголын сүрлэг байгалийн үзэсгэлэнг үзнэ.", ja: "モンゴルの壮大な自然風景を発見。" },
        { en: "Experience professionally guided horseback riding.", ko: "전문 가이드와 함께하는 승마를 체험합니다.", mn: "Мэргэжлийн хөтөчтэй морь унана.", ja: "プロのガイド付き乗馬を体験。" },
        { en: "Visit authentic Mongolian nomadic families.", ko: "진짜 몽골 유목민 가정을 방문합니다.", mn: "Жинхэнэ малчин айлд зочилно.", ja: "本物のモンゴル遊牧民の家庭を訪問。" },
        { en: "Experience traditional Mongolian ger accommodation.", ko: "전통 몽골 게르에서 숙박합니다.", mn: "Уламжлалт монгол гэрт хонож үзнэ.", ja: "伝統的なモンゴルのゲルに宿泊。" },
        { en: "Taste traditional Mongolian cuisine and dairy products.", ko: "전통 몽골 음식과 유제품을 맛봅니다.", mn: "Уламжлалт монгол хоол, цагаан идээ амтална.", ja: "伝統的なモンゴル料理と乳製品を味わう。" },
        { en: "Discover Mongolian horse culture and herding traditions.", ko: "몽골의 말 문화와 목축 전통을 알아봅니다.", mn: "Монголын морин соёл, мал аж ахуйн уламжлалтай танилцана.", ja: "モンゴルの馬文化と牧畜の伝統を知る。" },
        { en: "Enjoy beautiful mountain and river landscapes.", ko: "아름다운 산과 강의 풍경을 즐깁니다.", mn: "Уул, голын сайхан байгалийг мэдэрнэ.", ja: "美しい山と川の風景を楽しむ。" },
        { en: "Capture memorable photographs of Mongolia's countryside.", ko: "몽골 시골의 기억에 남을 사진을 남깁니다.", mn: "Монголын хөдөөгийн дурсамжит зургийг авна.", ja: "モンゴルの田園の思い出に残る写真を撮影。" },
        { en: "Experience authentic local hospitality.", ko: "현지인의 진정한 환대를 경험합니다.", mn: "Нутгийн иргэдийн жинхэнэ зочломтгой занг мэдэрнэ.", ja: "地元の本物のおもてなしを体験。" },
      ],
    },
    logistics: [],
    included: [
      { en: "English-speaking tour guide", ko: "영어 가이드", mn: "Англи хэлтэй хөтөч", ja: "英語ガイド" },
      { en: "Private transportation with driver", ko: "기사 포함 전용 차량", mn: "Жолоочтой хувийн тээвэр", ja: "ドライバー付き専用車" },
      { en: "Fuel and ground transportation", ko: "연료 및 현지 교통", mn: "Шатахуун, газрын тээвэр", ja: "燃料および陸上交通" },
      { en: "Mongolian horses and professional local horse guides", ko: "몽골 말 및 전문 현지 말 가이드", mn: "Монгол адуу, орон нутгийн мэргэжлийн адуучин", ja: "モンゴル馬と現地のプロ乗馬ガイド" },
      { en: "Horseback riding equipment and safety gear", ko: "승마 장비 및 안전 장비", mn: "Морь унах хэрэгсэл, хамгаалах хэрэгсэл", ja: "乗馬用具と安全装備" },
      { en: "Four nights of accommodation", ko: "숙박 4박", mn: "4 шөнийн байр", ja: "4泊分の宿泊" },
      { en: "Meals and drinking water during the tour", ko: "여행 중 식사 및 식수", mn: "Аяллын үеийн хоол, ундны ус", ja: "ツアー中の食事と飲料水" },
      { en: "Nomadic family visits and cultural experiences", ko: "유목민 가정 방문 및 문화 체험", mn: "Малчин айлд зочлох, соёлын туршлага", ja: "遊牧民家庭訪問と文化体験" },
      { en: "Applicable entrance and activity fees", ko: "해당 입장료 및 활동비", mn: "Холбогдох орох болон үйл ажиллагааны төлбөр", ja: "該当する入場料・アクティビティ料金" },
    ],
    excluded: [
      { en: "International flights", ko: "국제선 항공권", mn: "Олон улсын нислэг", ja: "国際線航空券" },
      { en: "Mongolian visa fees, where applicable", ko: "몽골 비자 수수료(해당 시)", mn: "Монголын визийн хураамж (шаардлагатай бол)", ja: "モンゴルのビザ料金（該当する場合）" },
      { en: "Personal travel and medical insurance", ko: "개인 여행자 및 의료 보험", mn: "Хувийн аяллын болон эрүүл мэндийн даатгал", ja: "個人の旅行保険・医療保険" },
      { en: "Accommodation in Ulaanbaatar before and after the tour", ko: "여행 전후 울란바토르 숙박", mn: "Аяллын өмнө, дараа Улаанбаатарт байрлах зардал", ja: "ツアー前後のウランバートルでの宿泊" },
      { en: "Alcoholic beverages", ko: "주류", mn: "Согтууруулах ундаа", ja: "アルコール飲料" },
      { en: "Personal expenses", ko: "개인 경비", mn: "Хувийн зардал", ja: "個人的な費用" },
      { en: "Optional activities outside the confirmed itinerary", ko: "확정 일정 외 선택 활동", mn: "Баталгаажсан хөтөлбөрөөс гадуурх нэмэлт үйл ажиллагаа", ja: "確定旅程以外のオプション活動" },
    ],
    notices: [
      {
        en: "2027 tour dates and final itineraries are currently being prepared. The itinerary above is proposed and may be adjusted.",
        ko: "2027년 여행 일정과 최종 코스는 현재 준비 중입니다. 위 일정은 제안 일정이며 조정될 수 있습니다.",
        mn: "2027 оны аяллын огноо, эцсийн хөтөлбөрийг одоогоор бэлтгэж байна. Дээрх хөтөлбөр санал бөгөөд өөрчлөгдөж болно.",
        ja: "2027年のツアー日程と最終旅程は現在準備中です。上記の旅程は案であり、変更される場合があります。",
      },
      {
        en: "Guests are required to have appropriate travel and medical insurance covering horseback riding activities.",
        ko: "승마 활동을 보장하는 적절한 여행자 및 의료 보험 가입이 필수입니다.",
        mn: "Морь унах үйл ажиллагааг хамарсан аяллын болон эрүүл мэндийн даатгалтай байх шаардлагатай.",
        ja: "乗馬アクティビティを補償する適切な旅行保険・医療保険への加入が必須です。",
      },
    ],
    faq: [
      {
        q: { en: "Do I need previous horseback riding experience?", ko: "승마 경험이 꼭 있어야 하나요?", mn: "Өмнө нь морь унаж байсан туршлага хэрэгтэй юу?", ja: "乗馬経験は必要ですか？" },
        a: {
          en: "The riding program will be adapted to guests' experience levels, subject to assessment by professional horse guides.",
          ko: "승마 프로그램은 전문 말 가이드의 평가에 따라 참가자의 경험 수준에 맞게 조정됩니다.",
          mn: "Мэргэжлийн адуучдын үнэлгээнд үндэслэн морин хөтөлбөрийг зочдын туршлагад тохируулна.",
          ja: "乗馬プログラムは、プロの乗馬ガイドの判断のもと、参加者の経験レベルに合わせて調整します。",
        },
      },
      {
        q: { en: "Can I book a private tour?", ko: "단독 투어 예약이 가능한가요?", mn: "Хувийн аялал захиалж болох уу?", ja: "プライベートツアーは予約できますか？" },
        a: {
          en: "Customized private tours may be arranged upon request.",
          ko: "요청 시 맞춤 단독 투어를 준비해 드릴 수 있습니다.",
          mn: "Хүсэлтээр тусгай хувийн аялал зохион байгуулж болно.",
          ja: "ご要望に応じてカスタマイズしたプライベートツアーを手配できます。",
        },
      },
      {
        q: { en: "What kind of accommodation is provided?", ko: "어떤 숙소가 제공되나요?", mn: "Ямар байранд хонох вэ?", ja: "どのような宿泊施設ですか？" },
        a: {
          en: "The proposed accommodation includes traditional Mongolian gers and countryside accommodation. Specific arrangements will be confirmed before booking.",
          ko: "전통 몽골 게르와 시골 숙소가 제안되어 있습니다. 구체적인 숙소는 예약 전에 확정됩니다.",
          mn: "Уламжлалт монгол гэр болон хөдөөний байр санал болгож байна. Тодорхой байрыг захиалгаас өмнө баталгаажуулна.",
          ja: "伝統的なモンゴルのゲルと田園地帯の宿泊施設を予定しています。具体的な手配はご予約前に確定します。",
        },
      },
      {
        q: { en: "Is travel insurance required?", ko: "여행자 보험이 필수인가요?", mn: "Аяллын даатгал заавал шаардлагатай юу?", ja: "旅行保険は必須ですか？" },
        a: {
          en: "Guests are required to have appropriate travel and medical insurance covering horseback riding activities.",
          ko: "승마 활동을 보장하는 적절한 여행자 및 의료 보험 가입이 필수입니다.",
          mn: "Тийм. Морь унах үйл ажиллагааг хамарсан аяллын болон эрүүл мэндийн даатгалтай байх шаардлагатай.",
          ja: "はい。乗馬アクティビティを補償する適切な旅行保険・医療保険への加入が必須です。",
        },
      },
      {
        q: { en: "When is the best time to visit?", ko: "언제 방문하는 것이 가장 좋나요?", mn: "Хэзээ аялахад хамгийн тохиромжтой вэ?", ja: "おすすめの時期はいつですか？" },
        a: {
          en: "This tour is planned for June through September 2027.",
          ko: "이 투어는 2027년 6월부터 9월까지 운영 예정입니다.",
          mn: "Энэ аялал 2027 оны 6-аас 9-р сард явагдахаар төлөвлөгдсөн.",
          ja: "本ツアーは2027年6月から9月に実施予定です。",
        },
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────
  // Winter Hunting — ЗӨВХӨН МЭДЭЭЛЛИЙН ХҮСЭЛТ. Үнэ, урьдчилгаа, тооцоолуур байхгүй.
  // TODO(content): лицензтэй/бодит зураг эсэхийг баталгаажуулах.
  // ─────────────────────────────────────────────────────────────────────
  {
    slug: "winter-hunting",
    hero: {
      title: {
        en: "Winter Hunting Expedition",
        ko: "겨울 사냥 탐험",
        mn: "Өвлийн ангийн аялал",
        ja: "冬の狩猟エクスペディション",
      },
      subtitle: {
        en: "6 days / 5 nights · 1–4 travelers · Winter · Price on request",
        ko: "5박 6일 · 1–4명 · 겨울 · 가격 문의",
        mn: "6 өдөр / 5 шөнө · 1–4 хүн · Өвөл · Үнэ хүсэлтээр",
        ja: "6日間 / 5泊 · 1〜4名 · 冬 · 料金はお問い合わせ",
      },
      image: winterHuntingHero,
    },
    overview: {
      duration: { mn: "6 өдөр / 5 шөнө", ko: "5박 6일", en: "6 days / 5 nights", ja: "6日間 / 5泊" },
      groupSize: { mn: "1–4 хүн", ko: "1–4명", en: "1–4 travelers", ja: "1〜4名" },
    },
    description: {
      en: "Proposed specialist itinerary with two nights in Ulaanbaatar and three nights in a heated countryside cabin.",
      ko: "울란바토르 2박, 지방의 난방 캐빈 3박을 포함하는 전문 여행 제안.",
      mn: "Улаанбаатарт 2 шөнө, хөдөө дулаан байшинд 3 шөнө байрлах тусгай сонирхлын санал.",
      ja: "ウランバートル2泊、暖房付きの地方キャビン3泊を含む専門的な旅程のご提案。",
    },
    accommodation: {
      en: "Two nights in Ulaanbaatar and three nights in a heated countryside cabin.",
      ko: "울란바토르 2박, 지방의 난방 캐빈 3박.",
      mn: "Улаанбаатарт 2 шөнө, хөдөө дулаан байшинд 3 шөнө.",
      ja: "ウランバートル2泊、暖房付きの地方キャビン3泊。",
    },
    days: [],
    logistics: [],
    included: [],
    excluded: [],
    notices: [
      {
        en: "Public information and inquiries only. No booking confirmation or payment until all legal permits, wildlife protection, insurance and safety requirements have been verified.",
        ko: "현재 정보 문의만 가능합니다. 법적 허가, 야생동물 보호, 보험 및 안전 요건 확인 전에는 예약 확정이나 결제를 받지 않습니다.",
        mn: "Одоогоор зөвхөн мэдээллийн хүсэлт авна. Хууль, зөвшөөрөл, ан амьтны хамгаалал, даатгал, аюулгүй байдлыг албан ёсоор баталгаажуулахаас өмнө захиалга батлах, төлбөр авахгүй.",
        ja: "現在は情報提供とお問い合わせのみ受け付けています。法的許可、野生動物保護、保険、安全要件がすべて確認されるまで、予約の確定やお支払いは承りません。",
      },
    ],
  },
];

export function getTourBySlug(slug: string): Tour | undefined {
  return tours.find((tour) => tour.slug === slug);
}

/** Баримтын дарааллаар (shared/tours-2027.ts-ийн TOURS_2027) */
export function toursInCatalogOrder(): Tour[] {
  return TOURS_2027.map((c) => getTourBySlug(c.slug)).filter((t): t is Tour => Boolean(t));
}
