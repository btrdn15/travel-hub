/**
 * Баг, жуулчдын сэтгэгдэл. (Бүртгэл, хаяг: shared/company.ts)
 *
 * ЭНД ЗӨВХӨН БОДИТ МЭДЭЭЛЭЛ БИЧНЭ. Хоосон жагсаалт сайт дээр харагдахгүй,
 * бөглөмөгц "Бидний тухай", нүүр хуудсанд автоматаар гарна.
 */
import type { L10n } from "@shared/tours-2027";

export type TeamMember = {
  name: string;
  role: L10n;
  bio?: L10n;
  /** import хийсэн зураг эсвэл /images/... зам */
  photo?: string;
};

export type Review = {
  /** Зочны зөвшөөрсөн нэр эсвэл эхний үсэг */
  name: string;
  country: string;
  /** Жишээ: "2026-08" */
  date: string;
  /** 1–5 */
  rating: number;
  /** Зочны бичсэн эх хэлээр нь, өөрчлөхгүй */
  text: string;
};

export const TEAM: TeamMember[] = [];

/** Зөвхөн аялалд бодитоор оролцож, нийтлэхийг зөвшөөрсөн зочдын сэтгэгдэл (brief §8) */
export const REVIEWS: Review[] = [];
