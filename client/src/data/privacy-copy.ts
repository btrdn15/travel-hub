/**
 * Нууцлалын бодлого. Сайтын код бодитоор юу цуглуулж, хаашаа илгээдэгт тулгуурлав
 * (booking-form, server/booking.ts, client/index.html). Тэдгээр өөрчлөгдвөл энд шинэчилнэ.
 */
import type { SiteLang } from "@shared/tours-2027";

export type PrivacySection = { title: string; body: string };

export const PRIVACY_COPY: Record<SiteLang, { updated: string; sections: PrivacySection[] }> = {
  en: {
    updated: "Last updated: 23 December 2026",
    sections: [
      { title: "Who we are", body: "Olon Nuur Travel LLC operates this website and is responsible for the personal data you send through it. Contact: olonnuurtravel@gmail.com." },
      { title: "What we collect", body: "When you send a tour request: your name, email address, chosen tour, travel date, number of travelers, any message you write, and the language you used. Please do not include medical or other sensitive details unless we need them for your trip. The form does not ask for card details." },
      { title: "Why we use it", body: "To answer your request, prepare a quotation and agreement, arrange and run your tour, and contact you about it." },
      { title: "Who receives it", body: "Our staff, and the providers of the email, hosting and message-automation services we use to handle requests. When you travel with us, we give guides, drivers and accommodation the details they need for your trip. We do not sell your data." },
      { title: "Cookies and analytics", body: "We use Google Analytics to see how the site is used; it sets cookies and sends usage data to Google. Fonts are loaded from Google. Your browser also stores your language choice. You can block or delete cookies in your browser settings." },
      { title: "Transfers abroad", body: "We work in Mongolia, and some of our service providers process data in other countries, so your data may be handled outside the country where you live." },
      { title: "How long we keep it", body: "For as long as needed to handle your request and trip and to meet our legal and accounting obligations." },
      { title: "Your choices", body: "You can ask to see, correct or delete your data by writing to olonnuurtravel@gmail.com. We may need to keep some records where the law requires it." },
    ],
  },
  ko: {
    updated: "최종 수정일: 2026년 12월 23일",
    sections: [
      { title: "운영 주체", body: "본 웹사이트는 Olon Nuur Travel LLC가 운영하며, 이를 통해 보내주신 개인정보를 책임지고 관리합니다. 문의: olonnuurtravel@gmail.com" },
      { title: "수집하는 정보", body: "여행 문의 시 이름, 이메일, 선택한 상품, 여행 날짜, 인원수, 직접 작성하신 메시지, 사용 언어를 수집합니다. 여행에 필요한 경우가 아니면 건강 정보 등 민감한 내용은 적지 말아 주세요. 문의 양식에서는 카드 정보를 요구하지 않습니다." },
      { title: "이용 목적", body: "문의 답변, 견적 및 계약서 작성, 여행 준비와 진행, 관련 연락을 위해 이용합니다." },
      { title: "정보를 받는 곳", body: "당사 직원과, 문의 처리에 사용하는 이메일·호스팅·메시지 자동화 서비스 제공업체입니다. 여행 시에는 가이드, 운전기사, 숙소에 필요한 정보를 전달합니다. 개인정보를 판매하지 않습니다." },
      { title: "쿠키 및 분석", body: "사이트 이용 현황 파악을 위해 Google Analytics를 사용하며, 쿠키가 설정되고 이용 데이터가 Google로 전송됩니다. 글꼴은 Google에서 불러옵니다. 선택한 언어는 브라우저에 저장됩니다. 쿠키는 브라우저 설정에서 차단하거나 삭제할 수 있습니다." },
      { title: "국외 이전", body: "당사는 몽골에서 업무를 수행하며 일부 서비스 제공업체는 다른 국가에서 데이터를 처리하므로, 거주 국가 밖에서 개인정보가 처리될 수 있습니다." },
      { title: "보관 기간", body: "문의 및 여행 처리와 법적·회계상 의무 이행에 필요한 기간 동안 보관합니다." },
      { title: "이용자의 권리", body: "olonnuurtravel@gmail.com으로 개인정보 열람, 정정, 삭제를 요청하실 수 있습니다. 법률에 따라 일부 기록은 보관해야 할 수 있습니다." },
    ],
  },
  mn: {
    updated: "Сүүлд шинэчилсэн: 2026 оны 12-р сарын 23",
    sections: [
      { title: "Бид хэн бэ", body: "Энэ вэбсайтыг Olon Nuur Travel LLC ажиллуулдаг бөгөөд сайтаар илгээсэн хувийн мэдээллийг тань хариуцна. Холбоо барих: olonnuurtravel@gmail.com." },
      { title: "Ямар мэдээлэл цуглуулдаг вэ", body: "Аяллын хүсэлт илгээхэд нэр, имэйл, сонгосон аялал, огноо, хүний тоо, таны бичсэн мессеж, ашигласан хэлийг авна. Аялалд шаардлагагүй бол эрүүл мэнд зэрэг эмзэг мэдээлэл бүү бичээрэй. Маягтаар картын мэдээлэл асуудаггүй." },
      { title: "Юунд ашигладаг вэ", body: "Хүсэлтэд хариулах, үнийн санал, гэрээ бэлтгэх, аяллыг зохион байгуулах, үүнтэй холбоотойгоор тантай холбогдоход ашиглана." },
      { title: "Хэнд дамжуулдаг вэ", body: "Манай ажилтнууд болон хүсэлт боловсруулахад ашигладаг имэйл, хостинг, мессеж автоматжуулалтын үйлчилгээ үзүүлэгчид. Аяллын үед хөтөч, жолооч, байрлах газарт шаардлагатай мэдээллийг өгнө. Бид таны мэдээллийг худалддаггүй." },
      { title: "Күүки ба аналитик", body: "Сайтын ашиглалтыг мэдэхийн тулд Google Analytics ашигладаг. Энэ нь күүки үүсгэж, ашиглалтын мэдээллийг Google руу илгээнэ. Фонтыг Google-ээс ачаална. Сонгосон хэл тань хөтчид тань хадгалагдана. Күүкиг хөтчийнхөө тохиргооноос хааж, устгаж болно." },
      { title: "Гадаад руу дамжуулах", body: "Бид Монголд ажилладаг, зарим үйлчилгээ үзүүлэгч өөр улсад мэдээлэл боловсруулдаг тул таны мэдээлэл амьдардаг улсаас тань гадуур боловсруулагдаж болно." },
      { title: "Хэр удаан хадгалдаг вэ", body: "Хүсэлт, аяллыг тань гүйцэтгэх болон хууль, нягтлан бодох бүртгэлийн үүргээ биелүүлэхэд шаардлагатай хугацаанд хадгална." },
      { title: "Таны эрх", body: "olonnuurtravel@gmail.com хаягаар бичиж мэдээллээ үзэх, засуулах, устгуулах хүсэлт гаргаж болно. Хуулиар шаардсан зарим бүртгэлийг хадгалах шаардлагатай байж болно." },
    ],
  },
  ja: {
    updated: "最終更新日：2026年12月23日",
    sections: [
      { title: "運営者", body: "本サイトはOlon Nuur Travel LLCが運営し、サイトを通じて送信された個人情報の管理に責任を負います。連絡先：olonnuurtravel@gmail.com" },
      { title: "取得する情報", body: "ツアーのお問い合わせ時に、お名前、メールアドレス、ご希望のツアー、日程、人数、ご記入いただいたメッセージ、ご利用の言語を取得します。ご旅行に必要な場合を除き、健康状態などの機微な情報は記入しないでください。フォームでカード情報をお尋ねすることはありません。" },
      { title: "利用目的", body: "お問い合わせへの回答、お見積もりと契約書の作成、ツアーの手配と実施、およびそれらに関するご連絡のために利用します。" },
      { title: "情報の提供先", body: "当社スタッフ、およびお問い合わせ対応に使用するメール、ホスティング、メッセージ自動化サービスの提供会社です。ご旅行の際は、ガイド、ドライバー、宿泊先に必要な情報を伝えます。個人情報を販売することはありません。" },
      { title: "Cookieとアクセス解析", body: "サイトの利用状況を把握するためGoogle Analyticsを使用しています。Cookieが設定され、利用データがGoogleに送信されます。フォントはGoogleから読み込みます。選択した言語はブラウザに保存されます。Cookieはブラウザの設定で拒否または削除できます。" },
      { title: "国外への移転", body: "当社はモンゴルで業務を行い、一部のサービス提供会社は他国でデータを処理するため、お住まいの国以外で個人情報が取り扱われる場合があります。" },
      { title: "保存期間", body: "お問い合わせとご旅行への対応、および法令・会計上の義務を果たすために必要な期間保存します。" },
      { title: "お客様の権利", body: "olonnuurtravel@gmail.comまでご連絡いただければ、個人情報の開示、訂正、削除をご請求いただけます。法令により一部の記録を保存する必要がある場合があります。" },
    ],
  },
};
