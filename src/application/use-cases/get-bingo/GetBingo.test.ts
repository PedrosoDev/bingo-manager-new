import { describe, it, expect, beforeEach } from "vitest";
import { GetBingo } from "./GetBingo";
import { InMemoryBingoRepository } from "../../../domain/__mocks__/InMemoryBingoRepository";
import { Bingo } from "../../../domain/bingo";

describe("GetBingo", () => {
  let getBingo: GetBingo;
  let repository: InMemoryBingoRepository;

  beforeEach(() => {
    repository = new InMemoryBingoRepository();
    getBingo = new GetBingo(repository);
  });

  it("should return the bingo when it exists", async () => {
    const bingo = new Bingo({ name: "Test", cardCount: 5 });
    await repository.save(bingo);

    const result = await getBingo.execute({ id: bingo.id });

    expect(result.id).toBe(bingo.id);
    expect(result.name).toBe("Test");
    expect(result.cards).toHaveLength(5);
  });

  it("should throw when bingo is not found", async () => {
    await expect(getBingo.execute({ id: "non-existent-id" })).rejects.toThrow(
      "Bingo not found"
    );
  });

  it("should throw when id is empty", async () => {
    await expect(getBingo.execute({ id: "" })).rejects.toThrow();
  });

  it("should return bingo with all its cards", async () => {
    const bingo = new Bingo({ name: "Full Bingo", cardCount: 20 });
    await repository.save(bingo);

    const result = await getBingo.execute({ id: bingo.id });

    expect(result.cards).toHaveLength(20);
    expect(result.cards[0].serialNumber).toBeDefined();
    expect(result.cards[0].numbers).toHaveLength(5);
  });
});
