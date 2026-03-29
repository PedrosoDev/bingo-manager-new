import { Bingo } from "../../../domain/bingo";
import { IBingoRepository } from "../../../domain/IBingoRepository";

interface UpdateBingoInput {
  id: string;
  name: string;
}

export class UpdateBingo {
  constructor(private readonly repository: IBingoRepository) {}

  async execute(input: UpdateBingoInput): Promise<Bingo> {
    if (!input.id?.trim()) throw new Error("id must not be empty");
    if (!input.name?.trim()) throw new Error("name must not be empty");

    const bingo = await this.repository.findById(input.id);
    if (!bingo) throw new Error(`Bingo not found: ${input.id}`);

    bingo.rename(input.name);
    await this.repository.update(bingo);

    return bingo;
  }
}
