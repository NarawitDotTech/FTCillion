import "server-only";
import {prompts} from "../questions";
import type {RatedIdea} from "./types";

export function normalizeAnswer(answer: string) {
  // C, C++ and C# identify different languages.
  return answer.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu, " ").trim().replace(/^(a|an|the) /, "");
}

type Entry = {alias:string; key:string; words:string[]; idea:RatedIdea; question:string};
const indices = new Map<string,Map<string,Entry>>();
const glossary = new Map<string,Entry[]>();
const vocabulary = new Set<string>();

for (const prompt of prompts.values()) {
  const index = new Map<string,Entry>();
  for (const idea of prompt.answers) {
    for (const alias of idea.slice(2)) {
      const key = normalizeAnswer(alias);
      const words = key.split(" ");
      const entry = {alias,key,words,idea,question:prompt.prompt};
      index.set(key,entry);
      const references = glossary.get(key) ?? [];
      if (!references.some(ref=>ref.question===prompt.prompt)) references.push(entry);
      glossary.set(key,references);
      for (const word of words) vocabulary.add(word);
    }
  }
  indices.set(prompt.id,index);
}

// One missing, extra, swapped, or mistyped letter. Protect short words, numbers,
// identifiers, and words already known to mean something in the field guide.
function oneTypo(input:string, word:string) {
  if (Math.min(input.length,word.length)<4 || Math.abs(input.length-word.length)>1 ||
      vocabulary.has(input) || !/^[a-z]+$/.test(input) || !/^[a-z]+$/.test(word)) return false;
  let i=0;
  while (i<input.length && input[i]===word[i]) i++;
  if (input.length>word.length) return input.slice(i+1)===word.slice(i);
  if (input.length<word.length) return input.slice(i)===word.slice(i+1);
  if (input[i]===word[i+1] && input[i+1]===word[i] && input.slice(i+2)===word.slice(i+2)) return true;
  return input.length>=6 && input.slice(i+1)===word.slice(i+1);
}

function nearMatch(key:string,entries:Iterable<Entry>,sameIdea:boolean) {
  if (key.length<4 || key.length>96) return;
  const words=key.split(" ");
  let best:Entry|undefined, cost=3, ambiguous=false;
  for (const entry of entries) {
    let edits=0;
    if (entry.words.length!==words.length) {
      if (key.length<6 || !/^[a-z ]+$/.test(key) || key.replaceAll(" ","")!==entry.key.replaceAll(" ","")) continue;
      edits=1;
    } else {
      for (let i=0;i<words.length;i++) {
        if (words[i]===entry.words[i]) continue;
        if (!oneTypo(words[i],entry.words[i])) {edits=3;break;}
        if (++edits>2) break;
      }
    }
    if (!edits || edits>2 || edits>cost) continue;
    if (edits<cost) {best=entry;cost=edits;ambiguous=false;}
    else if (best && (sameIdea ? best.idea!==entry.idea : best.key!==entry.key)) ambiguous=true;
  }
  return ambiguous ? undefined : best;
}

const robotParts=indices.get("hw-onboard");
if (robotParts) indices.set("robot-part",robotParts);

const glossaryTerms = Array.from(glossary.values(),entries=>entries[0]);

function localMatch(question:string,key:string) {
  const index=indices.get(question);
  const exact=index?.get(key);
  if (exact || !index || glossary.has(key)) return exact;
  return nearMatch(key,index.values(),true);
}

function glossaryTerm(key:string) {
  return glossary.get(key)?.[0] ?? nearMatch(key,glossaryTerms,false);
}
export function recognizeAnswer(question:string,answer:string) {
  const key=normalizeAnswer(answer);
  const local=localMatch(question,key);
  const term=local ?? glossaryTerm(key);
  const spelling=term && term.key!==key ? term.alias : undefined;
  // An idea from another prompt helps identify the term. Its tier belongs to that prompt.
  const references=term ? glossary.get(term.key)?.slice(0,4).map(e=>({example:e.alias,categoryQuestion:e.question})) : undefined;
  return {idea:local?.idea,spelling,references};
}

function legacyAlias(normalized:string) {
  if (/^(nylon )?(zip|cable) ?(tie|ties)$/.test(normalized)) return "cable tie";
  if (/^(winning (the )?)?inspire( award)?$/.test(normalized)) return "inspire award";
  return normalized;
}
export function frequencyKey(question:string,answer:string) {
  const normalized=normalizeAnswer(answer);
  const entry=localMatch(question,normalized);
  return entry ? normalizeAnswer(entry.idea[2]) : legacyAlias(glossaryTerm(normalized)?.key ?? normalized);
}

// Already accepted submissions can have a hash from before an alias or spelling
// was recognized. Use the old key only when checking a saved submission ID.
export function oldFrequencyKeys(question:string,answer:string) {
  const old=answer.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").trim().replace(/^(a|an|the) /,"");
  const exact=indices.get(question)?.get(old);
  return new Set([legacyAlias(old),...(exact?[normalizeAnswer(exact.idea[2])]:[])]);
}
