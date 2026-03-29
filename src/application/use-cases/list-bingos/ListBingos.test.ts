import { describe, it, expect, beforeEach } from "vitest";
import { ListBingos } from "./ListBingos";
import { InMemoryBingoRepository } from "../../../domain/__mocks__/InMemoryBingoRepository";
import { Bingo } from "../../../domain/bingo";

describe("ListBingos", () => {
  let listBingos: ListBingos;
  let repository: InMemoryBingoRepository;

  beforeEach(() => {
    repository = new InMemoryBingoRepository();
    listBingos = new ListBingos(repository);
  });

  it("should return an empty array when no bingos exist", async () => {
    const result = await listBingos.execute();
    expect(result).toEqual([]);
  });

  it("should return summaries for all saved bingos", async () => {
    const bingo1 = new Bingo({ name: "Bingo 1", cardCount: 5 });
    const bingo2 = new Bingo({ name: "Bingo 2", cardCount: 10 });
    await repository.save(bingo1);
    await repository.save(bingo2);

    const result = await listBingos.execute();

    expect(result).toHaveLength(2);
  });

  it("should return summaries with correct fields", async () => {
    const bingo = new Bingo({ name: "Test Bingo", cardCount: 7 });
    await repository.save(bingo);

    const result = await listBingos.execute();

    expect(result[0]).toHaveProperty("id");
    expect(result[0]).toHaveProperty("name");
    expect(result[0]).toHaveProperty("cardCount");
    expect(result[0]).toHaveProperty("createdAt");
    expect(result[0]).not.toHaveProperty("cards");
  });

  it("should have correct cardCount in summary", async () => {
    const bingo = new Bingo({ name: "Test", cardCount: 15 });
    await repository.save(bingo);

    const result = await listBingos.execute();

    expect(result[0].cardCount).toBe(15);
  });

  it("should return all multiple bingos", async () => {
    for (let i = 1; i <= 3; i++) {
      const bingo = new Bingo({ name: `Bingo ${i}`, cardCount: i * 5 });
      await repository.save(bingo);
    }

    const result = await listBingos.execute();

    expect(result).toHaveLength(3);
    expect(result[0].name).toBe("Bingo 1");
    expect(result[1].name).toBe("Bingo 2");
    expect(result[2].name).toBe("Bingo 3");
  });
});
