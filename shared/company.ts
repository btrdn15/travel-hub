/**
 * Компанийн албан ёсны мэдээлэл (client, server, JSON-LD бүгд эндээс).
 * Эх сурвалж: "Olon Nuur Travel Website Content" баримт, 2026-12-23.
 * Хоосон ("") талбар сайт дээр харагдахгүй.
 */
import type { L10n } from "./tours-2027";

export const COMPANY = {
  legalName: {
    en: "Olon Nuur Travel LLC",
    ko: "Olon Nuur Travel LLC",
    mn: "Олон нуур трэвел ХХК",
    ja: "Olon Nuur Travel LLC",
  } as L10n,
  registrationNumber: "7236305",
  certificateNumber: "000352629",
  /** YYYY-MM-DD */
  registeredOn: "2026-01-15",
  registeredOnText: {
    en: "15 January 2026",
    ko: "2026년 1월 15일",
    mn: "2026 оны 1-р сарын 15",
    ja: "2026年1月15日",
  } as L10n,
  activity: {
    en: "Tourism (79110)",
    ko: "관광업 (79110)",
    mn: "Аялал жуулчлал (79110)",
    ja: "観光業（79110）",
  } as L10n,
  /** Аялал жуулчлалын зөвшөөрлийн дугаар — баримтад байхгүй */
  licenseNumber: "" as string,
  location: {
    en: "Bayangol District, Ulaanbaatar, Mongolia",
    ko: "몽골 울란바토르 바양골구",
    mn: "Монгол Улс, Улаанбаатар, Баянгол дүүрэг",
    ja: "モンゴル国ウランバートル市バヤンゴル区",
  } as L10n,
  /** Google Maps холбоос. Гудамж, байрны яг хаяг тодорхой болмогц бөглөнө. */
  mapUrl: "" as string,
};
