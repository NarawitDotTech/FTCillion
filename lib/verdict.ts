export const tiers = [
  ["Common", "One of the first ideas many FTC teams would give."],
  ["Uncommon", "A familiar idea that fewer teams would immediately think of."],
  ["Rare", "A sensible answer that would come up only occasionally."],
  ["Deep Cut", "An overlooked detail from FTC practice or competition that experienced teams might recognize."],
  ["Schooler", "An uncommon insight that teaches something by revealing a cause, tradeoff, or connection most teams would miss."],
  ["Robotics Geeks", "A specialized robotics insight that few teams would think to apply to this particular question."],
  ["1 in ftcliion", "An exceptionally original answer that fits the question and makes sense once explained."],
] as const;
export type Verdict = {source?: "bank"; correctedAnswer?:string; tier: typeof tiers[number][0] | "Try again"; explanation: string};
export function validVerdict(value: unknown): value is Verdict {
  if (!value || typeof value !== "object") return false;
  const {tier, explanation, correctedAnswer} = value as Partial<Verdict>;
  return (tier === "Try again" || tiers.some(([name]) => name === tier))
    && (correctedAnswer===undefined || (typeof correctedAnswer==="string" && correctedAnswer.trim()===correctedAnswer &&
      correctedAnswer.length>0 && correctedAnswer.length<=120 && !/[\r\n\p{Extended_Pictographic}]/u.test(correctedAnswer)))
    && typeof explanation === "string" && explanation.trim() === explanation && explanation.length > 0
    && explanation.length <= 360 && !/[\r\n%\p{Extended_Pictographic}]/u.test(explanation)
    && !/\bpercent(?:age)?\b/i.test(explanation)
    && Array.from(new Intl.Segmenter("en", {granularity:"sentence"}).segment(explanation)).length === 1;
}

export const pollenByTier: Record<Exclude<Verdict["tier"], "Try again">, number> = {
  Common: 1, Uncommon: 2, Rare: 3, "Deep Cut": 5,
  Schooler: 8, "Robotics Geeks": 13, "1 in ftcliion": 21
};
export const pollinationMs = 2300;
