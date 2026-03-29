import { Bingo } from "../bingo";
import { IBingoRepository } from "../IBingoRepository";

export class InMemoryBingoRepository implements IBingoRepository {
  private store = new Map<string, Bingo>();

  async save(bingo: Bingo): Promise<void> {
    this.store.set(bingo.id, bingo);
  }

  async findById(id: string): Promise<Bingo | null> {
    return this.store.get(id) ?? null;
  }

  async findAll(): Promise<Bingo[]> {
    return Array.from(this.store.values());
  }

  async update(bingo: Bingo): Promise<void> {
    this.store.set(bingo.id, bingo);
  }

  async delete(id: string): Promise<void> {
    this.store.delete(id);
  }
}
