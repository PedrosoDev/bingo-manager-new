import { describe, it, expect } from "vitest";
import { Card } from "./card";

describe("Card", () => {
  it("should have a serial number", () => {
    const card = new Card();
    expect(card.serialNumber).toBeDefined();
    expect(typeof card.serialNumber).toBe("string");
    expect(card.serialNumber.length).toBeGreaterThan(0);
  });

  it("should have a 5x5 grid", () => {
    const card = new Card();
    expect(card.numbers).toHaveLength(5);
    card.numbers.forEach((row) => expect(row).toHaveLength(5));
  });

  it("should have center cell as 0 (free space)", () => {
    const card = new Card();
    expect(card.numbers[2][2]).toBe(0);
  });

  it("should have numbers within column ranges", () => {
    const card = new Card();
    const ranges = [
      { min: 1, max: 15 },   // B
      { min: 16, max: 30 },  // I
      { min: 31, max: 45 },  // N
      { min: 46, max: 60 },  // G
      { min: 61, max: 75 },  // O
    ];
    ranges.forEach(({ min, max }, col) => {
      card.numbers.forEach((row, rowIndex) => {
        if (col === 2 && rowIndex === 2) return; // free space
        expect(card.numbers[rowIndex][col]).toBeGreaterThanOrEqual(min);
        expect(card.numbers[rowIndex][col]).toBeLessThanOrEqual(max);
      });
    });
  });

  it("should have no duplicate numbers", () => {
    const card = new Card();
    const allNumbers = card.numbers
      .flat()
      .filter((n) => n !== 0);
    const unique = new Set(allNumbers);
    expect(unique.size).toBe(allNumbers.length);
  });

  it("each card should have a unique serial number", () => {
    const a = new Card();
    const b = new Card();
    expect(a.serialNumber).not.toBe(b.serialNumber);
  });
});
