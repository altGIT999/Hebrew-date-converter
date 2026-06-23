import { describe, it, expect } from "vitest";
import { toHebrew, toGregorian } from "../src/index.js";
describe("date conversion", () => {
    it("gregorian → hebrew", () => {
        const res = toHebrew(new Date(2026,5,21));
        expect(res.year).toBe("תשפו");
        expect(res.day).toBe("ו");
    });
    it("hebrew → gregorian", () => {
        const res = toGregorian("תשפו", "תמוז","ו");
        expect(res.year).toBeDefined();
    });
});
