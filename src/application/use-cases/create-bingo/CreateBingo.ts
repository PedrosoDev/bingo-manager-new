import { Bingo } from "../../../domain/bingo";
import { IBingoRepository } from "../../../domain/IBingoRepository";

interface CreateBingoInput {
  name: string;
  cardCount: number;
}

export class CreateBingo {
  constructor(private readonly repository: IBingoRepository) {}

  async execute(input: CreateBingoInput): Promise<Bingo> {
    const bingo = new Bingo({ name: input.name, cardCount: input.cardCount });
    await this.repository.save(bingo);
    return bingo;
  }
}
