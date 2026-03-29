import { describe, it, expect } from "vitest";
import { Bingo } from "./bingo";

describe("Bingo", () => {
  it("should generate the specified number of cards", () => {
    const bingo = new Bingo({ name: "Christmas Bingo", cardCount: 10 });
    expect(bingo.cards).toHaveLength(10);
  });

  it("should expose the bingo name", () => {
    const bingo = new Bingo({ name: "Christmas Bingo", cardCount: 5 });
    expect(bingo.name).toBe("Christmas Bingo");
  });

  it("should have a unique id", () => {
    const a = new Bingo({ name: "A", cardCount: 1 });
    const b = new Bingo({ name: "B", cardCount: 1 });
    expect(a.id).toBeDefined();
    expect(a.id).not.toBe(b.id);
  });

  it("should record createdAt automatically", () => {
    const before = new Date();
    const bingo = new Bingo({ name: "June Bingo", cardCount: 1 });
    const after = new Date();
    expect(bingo.createdAt.getTime()).toBeGreaterThanOrEqual(before.getTime());
    expect(bingo.createdAt.getTime()).toBeLessThanOrEqual(after.getTime());
  });

  it("each card should have a unique serial number", () => {
    const bingo = new Bingo({ name: "Test", cardCount: 50 });
    const serials = bingo.cards.map((c) => c.serialNumber);
    expect(new Set(serials).size).toBe(50);
  });

  it("should throw when name is empty", () => {
    expect(() => new Bingo({ name: "", cardCount: 10 })).toThrow();
  });

  it("should throw when cardCount is less than 1", () => {
    expect(() => new Bingo({ name: "Test", cardCount: 0 })).toThrow();
  });

  it("no two cards should have identical numbers", () => {
    const bingo = new Bingo({ name: "Test", cardCount: 100 });

    const cardSignatures = bingo.cards.map((card) => {
      const flatSorted = card.numbers.flat().sort((a, b) => a - b).join(",");
      return flatSorted;
    });

    const uniqueSignatures = new Set(cardSignatures);
    expect(uniqueSignatures.size).toBe(100);
  });

  it("should rename a bingo", () => {
    const bingo = new Bingo({ name: "Original", cardCount: 5 });
    const originalId = bingo.id;
    const originalCards = bingo.cards;

    bingo.rename("Updated");

    expect(bingo.name).toBe("Updated");
    expect(bingo.id).toBe(originalId);
    expect(bingo.cards).toBe(originalCards);
  });

  it("should throw when renaming with empty string", () => {
    const bingo = new Bingo({ name: "Test", cardCount: 5 });
    expect(() => bingo.rename("")).toThrow();
  });
});
