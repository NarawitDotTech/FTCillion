import "server-only";
import {prompts} from "../questions";
import type {RatedIdea} from "./types";

export function normalizeAnswer(answer: string) {
  return answer.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim().replace(/^(a|an|the) /, "");
}

const indices = new Map<string, Map<string, RatedIdea>>();
for (const prompt of prompts.values()) {
  const index = new Map<string, RatedIdea>();
  for (const idea of prompt.answers) {
    for (const alias of idea.slice(2)) index.set(normalizeAnswer(alias), idea);
  }
  indices.set(prompt.id, index);
}

export function lookupIdea(question: string, answer: string) {
  return indices.get(question)?.get(normalizeAnswer(answer));
}

export function frequencyKey(question: string, answer: string) {
  const idea = lookupIdea(question, answer);
  if (idea) return normalizeAnswer(idea[2]);
  const normalized = normalizeAnswer(answer);
  // Preserve the original keys for historical plays.
  if (/^(nylon )?(zip|cable) ?(tie|ties)$/.test(normalized)) return "cable tie";
  if (/^(winning (the )?)?inspire( award)?$/.test(normalized)) return "inspire award";
  return normalized;
}
