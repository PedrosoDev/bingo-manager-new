import { IBingoRepository } from "../../../domain/IBingoRepository";
import { BingoSummary } from "../../types";

export class ListBingos {
  constructor(private readonly repository: IBingoRepository) {}

  async execute(): Promise<BingoSummary[]> {
    const bingos = await this.repository.findAll();
    return bingos.map((b) => ({
      id: b.id,
      name: b.name,
      cardCount: b.cards.length,
      createdAt: b.createdAt,
    }));
  }
}
