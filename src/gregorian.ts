import { HDate } from "@hebcal/core";

const months: Record<string, number> = {
  "תשרי": 7,
  "חשוון": 8,
  "כסלו": 9,
  "טבת": 10,
  "שבט": 11,

  "אדר": 12,
  "אדר א": 12,
  "אדר א׳": 12,
  "אדר ראשון": 12,

  "אדר ב": 13,
  "אדר ב׳": 13,
  "אדר שני": 13,

  "ניסן": 1,
  "אייר": 2,
  "סיוון": 3,
  "תמוז": 4,
  "אב": 5,
  "אלול": 6
};

export function parseMonth(monthStr: string): number {
  const normalized: string = monthStr.replace(/[׳']/g, "").trim();

  if (normalized === "אדר א" || normalized === "אדר ראשון") return 6;
  if (normalized === "אדר ב" || normalized === "אדר שני") return 7;

  return months[normalized] ?? 0;
}

const map: Record<string, number> = {
  א: 1, ב: 2, ג: 3, ד: 4, ה: 5, ו: 6, ז: 7, ח: 8, ט: 9,
  י: 10, כ: 20, ל: 30, מ: 40, נ: 50, ס: 60, ע: 70,
  פ: 80, צ: 90, ק: 100, ר: 200, ש: 300, ת: 400
};

function gematria(str: string): number {
  return [...str].reduce((sum: number, c: string) => sum + (map[c] ?? 0), 0);
}

export interface GregorianDate {
  year: number;
  month: number;
  day: number;
}

export function toGregorian(
  yearStr: string,
  monthStr: string,
  dayStr: string
): GregorianDate {
  const year: number = 5000 + gematria(yearStr);

  const month: number = parseMonth(monthStr);
  const day: number = gematria(dayStr);

  const h = new HDate(day, month, year);
  const g = h.greg();

  return {
    year: g.getFullYear(),
    month: g.getMonth() + 1,
    day: g.getDate()
  };
}