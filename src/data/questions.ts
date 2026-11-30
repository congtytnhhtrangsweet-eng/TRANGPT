import type { QuestionItem } from '../types';
import { LIT201_QUESTIONS, PRACTICE_DECKS } from './lit201Data';
import type { PracticeDeck } from './lit201Data';

export const ALL_QUESTIONS: QuestionItem[] = LIT201_QUESTIONS;
export const DECKS: PracticeDeck[] = PRACTICE_DECKS;
export const TOTAL_QUESTION_COUNT = ALL_QUESTIONS.length;

export function getQuestionsByTopic(topicId: string): QuestionItem[] {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionsByDeck(deckId: string): QuestionItem[] {
  const deck = DECKS.find((d) => d.id === deckId);
  if (!deck) return [];
  const qMap = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
  return deck.questionIds
    .map((id) => qMap.get(id))
    .filter((q): q is QuestionItem => Boolean(q));
}

export function getQuestionsByIds(ids: string[]): QuestionItem[] {
  const idSet = new Set(ids);
  return ALL_QUESTIONS.filter((q) => idSet.has(q.id));
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export interface ShuffledQuestion extends QuestionItem {
  shuffledOptions: [string, string, string, string];
  shuffledCorrectIndex: 0 | 1 | 2 | 3;
}

export function prepareShuffledQuestion(q: QuestionItem): ShuffledQuestion {
  const indexed = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  const mixed = shuffleArray(indexed);
  const correctIdx = mixed.findIndex((item) => item.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...q,
    shuffledOptions: [mixed[0].text, mixed[1].text, mixed[2].text, mixed[3].text],
    shuffledCorrectIndex: correctIdx,
  };
}

export function getArena50Questions(): ShuffledQuestion[] {
  const selected = shuffleArray(ALL_QUESTIONS).slice(0, 50);
  return selected.map(prepareShuffledQuestion);
}
