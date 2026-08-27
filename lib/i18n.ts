import type { Lang } from "./game";

export const LANG_NAMES: Record<Lang, string> = {
  en: "English",
  es: "Español",
};

export type Strings = {
  title: string;
  subtitle: string;
  loading: string;
  round: (n: number, total: number, letters: number) => string;
  wrong: string;
  helpPlaying: string;
  newChain: string;
  chainComplete: string;
  finished: (total: number, hintsUsed: number, totalHints: number) => string;
  playAgain: string;
  hintCount: (remaining: number) => string;
  noHintsLeft: string;
  nextHint: (label: string) => string;
  emptySlot: string;
  letterRemove: (letter: string) => string;
};

export const STRINGS: Record<Lang, Strings> = {
  en: {
    title: "WordGame",
    subtitle: "Every letter of your answer carries into the next round, plus one new one.",
    loading: "Loading…",
    round: (n, total, letters) => `Round ${n} of ${total} — ${letters} letters`,
    wrong: "Not the word we're after — change a letter.",
    helpPlaying: "Tap letters or use your keyboard. Backspace to undo.",
    newChain: "New chain",
    chainComplete: "Chain complete",
    finished: (total, hintsUsed, totalHints) =>
      `You finished all ${total} rounds using ${hintsUsed} of ${totalHints} hints.`,
    playAgain: "Play again",
    hintCount: (remaining) => `Hint (${remaining})`,
    noHintsLeft: "No hints left",
    nextHint: (label) => `Next: ${label}`,
    emptySlot: "Empty slot",
    letterRemove: (letter) => `Letter ${letter}, tap to remove`,
  },
  es: {
    title: "WordGame",
    subtitle: "Cada letra de tu respuesta pasa a la siguiente ronda, más una letra nueva.",
    loading: "Cargando…",
    round: (n, total, letters) => `Ronda ${n} de ${total} — ${letters} letras`,
    wrong: "Esa no es la palabra que buscamos — cambia una letra.",
    helpPlaying: "Toca las letras o usa el teclado. Retroceso para deshacer.",
    newChain: "Nueva cadena",
    chainComplete: "Cadena completa",
    finished: (total, hintsUsed, totalHints) =>
      `Completaste las ${total} rondas usando ${hintsUsed} de ${totalHints} pistas.`,
    playAgain: "Jugar de nuevo",
    hintCount: (remaining) => `Pista (${remaining})`,
    noHintsLeft: "Sin pistas restantes",
    nextHint: (label) => `Siguiente: ${label}`,
    emptySlot: "Casilla vacía",
    letterRemove: (letter) => `Letra ${letter}, toca para quitar`,
  },
};
