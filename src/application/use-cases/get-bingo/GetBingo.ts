import { Bingo } from "../../../domain/bingo";
import { IBingoRepository } from "../../../domain/IBingoRepository";

interface GetBingoInput {
  id: string;
}

export class GetBingo {
  constructor(private readonly repository: IBingoRepository) {}

  async execute(input: GetBingoInput): Promise<Bingo> {
    if (!input.id?.trim()) throw new Error("id must not be empty");

    const bingo = await this.repository.findById(input.id);
    if (!bingo) throw new Error(`Bingo not found: ${input.id}`);

    return bingo;
  }
}
