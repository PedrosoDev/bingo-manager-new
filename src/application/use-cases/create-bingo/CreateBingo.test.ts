import { describe, it, expect, beforeEach } from "vitest";
import { CreateBingo } from "./CreateBingo";
import { InMemoryBingoRepository } from "../../../domain/__mocks__/InMemoryBingoRepository";

describe("CreateBingo", () => {
  let createBingo: CreateBingo;
  let repository: InMemoryBingoRepository;

  beforeEach(() => {
    repository = new InMemoryBingoRepository();
    createBingo = new CreateBingo(repository);
  });

  it("should create a bingo with the correct name and card count", async () => {
    const result = await createBingo.execute({ name: "Christmas Bingo", cardCount: 10 });

    expect(result.name).toBe("Christmas Bingo");
    expect(result.cards).toHaveLength(10);
    expect(result.id).toBeDefined();
  });

  it("should persist the created bingo to the repository", async () => {
    const result = await createBingo.execute({ name: "Test Bingo", cardCount: 5 });

    const retrieved = await repository.findById(result.id);
    expect(retrieved).toBeDefined();
    expect(retrieved?.name).toBe("Test Bingo");
    expect(retrieved?.cards.length).toBe(5);
  });

  it("should throw when name is empty", async () => {
    await expect(createBingo.execute({ name: "", cardCount: 10 })).rejects.toThrow();
  });

  it("should throw when cardCount is less than 1", async () => {
    await expect(createBingo.execute({ name: "Test", cardCount: 0 })).rejects.toThrow();
  });

  it("should generate bingos with distinct ids", async () => {
    const first = await createBingo.execute({ name: "First", cardCount: 5 });
    const second = await createBingo.execute({ name: "Second", cardCount: 5 });

    expect(first.id).not.toBe(second.id);
  });
});
