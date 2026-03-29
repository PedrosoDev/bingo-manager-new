import { Bingo } from "./bingo";

export interface IBingoRepository {
  save(bingo: Bingo): Promise<void>;
  findById(id: string): Promise<Bingo | null>;
  findAll(): Promise<Bingo[]>;
  update(bingo: Bingo): Promise<void>;
  delete(id: string): Promise<void>;
}
