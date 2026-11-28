"use client";

import { useState } from "react";

import { getKanaReference } from "../../lib/kanaReferences";
import WritingPad from "./WritingPad";

type Card = {
  front: string;
  back: string;
};

const cards: Card[] = [
  { front: "あ", back: "a" },
  { front: "い", back: "i" },
  { front: "う", back: "u" },
  { front: "え", back: "e" },
  { front: "お", back: "o" },
  { front: "か", back: "ka" },
  { front: "き", back: "ki" },
  { front: "く", back: "ku" },
  { front: "け", back: "ke" },
  { front: "こ", back: "ko" },
  { front: "さ", back: "sa" },
  { front: "し", back: "shi" },
  { front: "す", back: "su" },
  { front: "せ", back: "se" },
  { front: "そ", back: "so" },
  { front: "た", back: "ta" },
  { front: "ち", back: "chi" },
  { front: "つ", back: "tsu" },
  { front: "て", back: "te" },
  { front: "と", back: "to" },
  { front: "な", back: "na" },
  { front: "に", back: "ni" },
  { front: "ぬ", back: "nu" },
  { front: "ね", back: "ne" },
  { front: "の", back: "no" },
  { front: "は", back: "ha" },
  { front: "ひ", back: "hi" },
  { front: "ふ", back: "fu" },
  { front: "へ", back: "he" },
  { front: "ほ", back: "ho" },
  { front: "ま", back: "ma" },
  { front: "み", back: "mi" },
  { front: "む", back: "mu" },
  { front: "め", back: "me" },
  { front: "も", back: "mo" },
  { front: "や", back: "ya" },
  { front: "ゆ", back: "yu" },
  { front: "よ", back: "yo" },
  { front: "ら", back: "ra" },
  { front: "り", back: "ri" },
  { front: "る", back: "ru" },
  { front: "れ", back: "re" },
  { front: "ろ", back: "ro" },
  { front: "わ", back: "wa" },
  { front: "を", back: "wo" },
  { front: "ん", back: "n" },
];

function shuffleDeck(deck: Card[]) {
  return [...deck].sort(() => Math.random() - 0.5);
}

export default function FlashCard() {
  const [shuffledDeck] = useState<Card[]>(() => shuffleDeck(cards));
  const [currentCard, setCurrentCard] = useState<Card>(
    () => shuffledDeck[0]
  );
  const [deck, setDeck] = useState<Card[]>(() => shuffledDeck.slice(1));
  const [discardPile, setDiscardPile] = useState<Card[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [attemptNumber, setAttemptNumber] = useState(0);

  const writingReference = getKanaReference(currentCard.front);

  function flipCard() {
    setIsFlipped((previous) => !previous);
  }

  function getNextCard() {
    let nextDeck = [...deck];
    let nextDiscardPile = [...discardPile, currentCard];

    if (nextDeck.length === 0) {
      nextDeck = shuffleDeck(nextDiscardPile);
      nextDiscardPile = [];
    }

    const nextCard = nextDeck[0];

    setCurrentCard(nextCard);
    setDeck(nextDeck.slice(1));
    setDiscardPile(nextDiscardPile);
    setIsFlipped(false);
    setAttemptNumber((previous) => previous + 1);
  }

  return (
    <div className="flashcard-container">
      <button type="button" onClick={flipCard} className="flashcard">
        <div
          className={`flashcard-inner ${
            isFlipped ? "flashcard-flipped" : ""
          }`}
        >
          <div className="flashcard-face flashcard-front">
            {currentCard.front}
          </div>

          <div className="flashcard-face flashcard-back">
            {currentCard.back}
          </div>
        </div>
      </button>

      <button type="button" onClick={getNextCard} className="next-button">
        Next
      </button>

      {writingReference && (
        <WritingPad
          key={attemptNumber}
          reference={writingReference}
          showGuide
        />
      )}
    </div>
  );
}