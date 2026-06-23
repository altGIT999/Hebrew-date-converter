import { HDate } from "@hebcal/core";

const months = {
 "תשרי": 7,
  "חשוון":8,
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
export function parseMonth(monthStr) {
  const normalized = monthStr.replace(/[׳']/g, "").trim();

  if (normalized === "אדר א" || normalized === "אדר ראשון") return 6;
  if (normalized === "אדר ב" || normalized === "אדר שני") return 7;
console.log(months[monthStr]);

  return months[monthStr];
}
const map = {
  א:1, ב:2, ג:3, ד:4, ה:5, ו:6, ז:7, ח:8, ט:9,
  י:10, כ:20, ל:30, מ:40, נ:50, ס:60, ע:70,
  פ:80, צ:90, ק:100, ר:200, ש:300, ת:400
};
function gematria(str) {
  return [...str].reduce((sum, c) => sum + (map[c] || 0), 0);
}

export function toGregorian(yearStr, monthStr, dayStr) {
  const year = 5000 + gematria(yearStr); 

  const month = parseMonth(monthStr);
  const day = gematria(dayStr);

  const h = new HDate(day, month, year);
  console.log(h);
  const g = h.greg();

  return {
    year: g.getFullYear(),
    month: g.getMonth() + 1,
    day: g.getDate()
  };
}
