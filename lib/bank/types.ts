import type {Verdict} from "../verdict";

export type ScoredTier = Exclude<Verdict["tier"], "Try again">;
export type RatedIdea = [tier: ScoredTier, explanation: string, firstAlias: string, ...aliases: string[]];

export type Prompt = {
  id: string;
  category: string;
  prompt: string;
  hint: string;
  answers: RatedIdea[];
};
