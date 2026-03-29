import { randomUUID } from "crypto";
import { Card } from "./card";

interface CreateBingoInput {
  name: string;
  cardCount: number;
}

function getCardSignature(card: Card): string {
  return card.numbers.flat().sort((a, b) => a - b).join(",");
}

export class Bingo {
  readonly id: string;
  name: string;
  readonly cards: Card[];
  readonly createdAt: Date;

  constructor({ name, cardCount }: CreateBingoInput) {
    if (!name.trim()) throw new Error("Bingo name must not be empty");
    if (cardCount < 1) throw new Error("cardCount must be at least 1");

    this.id = randomUUID();
    this.name = name;
    this.createdAt = new Date();
    this.cards = this.generateUniqueCards(cardCount);
  }

  rename(newName: string): void {
    if (!newName.trim()) throw new Error("Bingo name must not be empty");
    this.name = newName;
  }

  private generateUniqueCards(count: number): Card[] {
    const cards: Card[] = [];
    const signatures = new Set<string>();

    while (cards.length < count) {
      const card = new Card();
      const sig = getCardSignature(card);

      if (!signatures.has(sig)) {
        signatures.add(sig);
        cards.push(card);
      }
    }

    return cards;
  }
}
