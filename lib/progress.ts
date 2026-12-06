import {questions,type Question} from "./questions";
import {validVerdict,type Verdict} from "./verdict";

export const saveKey="ftcilliant.progress.v1";
export const roundSeconds=30;
export type Entry={roundNumber?:number;prompt:string;answer:string;verdict:Verdict};
export type Progress={
  run?:{start:number;length:number;duration:number;initialScore:number};seconds?:number;untimed?:boolean;deck:string[];round:number;score:number;answer:string;context:string;verdict:Verdict|null;
  canClarify:boolean;id:string;history:Entry[];paused:boolean
};
export function restore(): (Omit<Progress,"deck">&{deck:Question[]})|null {
  const raw=localStorage.getItem(saveKey);
  if(!raw)return null;
  const data=JSON.parse(raw) as Progress;
  if(!data||!Array.isArray(data.deck)||!data.deck.length||new Set(data.deck).size!==data.deck.length
    ||!Number.isSafeInteger(data.round)||data.round<0||!Number.isSafeInteger(data.score)||data.score<0
    ||typeof data.answer!=="string"||typeof data.context!=="string"||typeof data.id!=="string"
    ||!/^[0-9a-f-]{36}$/i.test(data.id)||!(data.verdict===null||validVerdict(data.verdict))
    ||!Array.isArray(data.history)||!data.history.every(e=>e&&typeof e.prompt==="string"&&typeof e.answer==="string"&&validVerdict(e.verdict)))return null;
  const deck:Question[]=[];
  for(const id of data.deck){
    const q=questions.find(q=>q[0]===id);
    if(!q)return null;
    deck.push(q);
  }
  return {...data,deck};
}
