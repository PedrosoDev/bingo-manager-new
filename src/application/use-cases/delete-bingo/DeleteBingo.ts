import { IBingoRepository } from "../../../domain/IBingoRepository";

interface DeleteBingoInput {
  id: string;
}

export class DeleteBingo {
  constructor(private readonly repository: IBingoRepository) {}

  async execute(input: DeleteBingoInput): Promise<void> {
    if (!input.id?.trim()) throw new Error("id must not be empty");

    const bingo = await this.repository.findById(input.id);
    if (!bingo) throw new Error(`Bingo not found: ${input.id}`);

    await this.repository.delete(input.id);
  }
}
