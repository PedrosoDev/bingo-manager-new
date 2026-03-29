import { describe, it, expect, beforeEach } from "vitest";
import { UpdateBingo } from "./UpdateBingo";
import { InMemoryBingoRepository } from "../../../domain/__mocks__/InMemoryBingoRepository";
import { Bingo } from "../../../domain/bingo";

describe("UpdateBingo", () => {
  let updateBingo: UpdateBingo;
  let repository: InMemoryBingoRepository;

  beforeEach(() => {
    repository = new InMemoryBingoRepository();
    updateBingo = new UpdateBingo(repository);
  });

  it("should update the bingo name", async () => {
    const bingo = new Bingo({ name: "Original", cardCount: 5 });
    await repository.save(bingo);

    const result = await updateBingo.execute({ id: bingo.id, name: "Updated" });

    expect(result.name).toBe("Updated");
    expect(result.id).toBe(bingo.id);
  });

  it("should persist the updated bingo", async () => {
    const bingo = new Bingo({ name: "Original", cardCount: 5 });
    await repository.save(bingo);

    await updateBingo.execute({ id: bingo.id, name: "Updated" });

    const retrieved = await repository.findById(bingo.id);
    expect(retrieved?.name).toBe("Updated");
  });

  it("should throw when bingo is not found", async () => {
    await expect(updateBingo.execute({ id: "non-existent", name: "New Name" })).rejects.toThrow(
      "Bingo not found"
    );
  });

  it("should throw when id is empty", async () => {
    await expect(updateBingo.execute({ id: "", name: "New Name" })).rejects.toThrow();
  });

  it("should throw when name is empty", async () => {
    const bingo = new Bingo({ name: "Original", cardCount: 5 });
    await repository.save(bingo);

    await expect(updateBingo.execute({ id: bingo.id, name: "" })).rejects.toThrow();
  });

  it("should preserve cards after rename", async () => {
    const bingo = new Bingo({ name: "Original", cardCount: 8 });
    await repository.save(bingo);
    const originalCards = bingo.cards;

    const result = await updateBingo.execute({ id: bingo.id, name: "Updated" });

    expect(result.cards).toBe(originalCards);
    expect(result.cards).toHaveLength(8);
  });
});
