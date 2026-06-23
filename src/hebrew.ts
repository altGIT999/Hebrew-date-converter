// declare module "@hebcal/core";
import { HDate } from "@hebcal/core";

const MONTHS: string[] = [
  "ניסן", "אייר",
  "סיון", "תמוז", "אב", "אלול",
  "תשרי", "חשון", "כסלו", "טבת",
  "שבט", "אדר"
];

const units: string[] = ["", "א", "ב", "ג", "ד", "ה", "ו", "ז", "ח", "ט"];
const tens: string[] = ["", "י", "כ", "ל", "מ", "נ", "ס", "ע", "פ", "צ"];
const hundreds: string[] = ["", "ק", "ר", "ש", "ת"];

const special: Record<number, string> = {
  15: "טו",
  16: "טז"
};

export function yearToHebrewLetters(year: number): string {
  let result = "";
  let value = year % 1000;

  let hund = Math.floor(value / 100);
  value -= hund * 100;

  while (hund > 5) {
    result += hundreds[4];
    hund -= 4;
  }

  result += hundreds[hund] ?? "";

  if (special[value]) {
    result += special[value];
  } else {
    const t = Math.floor(value / 10);
    const u = value % 10;

    result += tens[t] ?? "";
    result += units[u] ?? "";
  }

  return result;
}

export interface HebrewDateResult {
  year: string;
  month: number;
  monthName: string;
  day: string;
  label: string;
}

export function toHebrew(date: string | Date): HebrewDateResult {
  const d = new Date(date);

  const h = new HDate(d);

  const month: number = h.getMonth();

  return {
    year: yearToHebrewLetters(h.getFullYear()),
    month,
    monthName: MONTHS[month - 1] ?? "",
    day: yearToHebrewLetters(h.getDate()),
    label: h.toString()
  };
}