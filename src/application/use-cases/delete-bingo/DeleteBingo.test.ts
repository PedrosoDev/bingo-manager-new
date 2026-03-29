import { describe, it, expect, beforeEach } from "vitest";
import { DeleteBingo } from "./DeleteBingo";
import { InMemoryBingoRepository } from "../../../domain/__mocks__/InMemoryBingoRepository";
import { Bingo } from "../../../domain/bingo";

describe("DeleteBingo", () => {
  let deleteBingo: DeleteBingo;
  let repository: InMemoryBingoRepository;

  beforeEach(() => {
    repository = new InMemoryBingoRepository();
    deleteBingo = new DeleteBingo(repository);
  });

  it("should delete an existing bingo", async () => {
    const bingo = new Bingo({ name: "To Delete", cardCount: 5 });
    await repository.save(bingo);

    await deleteBingo.execute({ id: bingo.id });

    const retrieved = await repository.findById(bingo.id);
    expect(retrieved).toBeNull();
  });

  it("should throw when bingo is not found", async () => {
    await expect(deleteBingo.execute({ id: "non-existent-id" })).rejects.toThrow(
      "Bingo not found"
    );
  });

  it("should throw when id is empty", async () => {
    await expect(deleteBingo.execute({ id: "" })).rejects.toThrow();
  });

  it("should not affect other bingos when deleting one", async () => {
    const bingo1 = new Bingo({ name: "Keep", cardCount: 5 });
    const bingo2 = new Bingo({ name: "Delete", cardCount: 5 });
    await repository.save(bingo1);
    await repository.save(bingo2);

    await deleteBingo.execute({ id: bingo2.id });

    const kept = await repository.findById(bingo1.id);
    expect(kept).toBeDefined();
    expect(kept?.name).toBe("Keep");

    const deleted = await repository.findById(bingo2.id);
    expect(deleted).toBeNull();
  });
});
