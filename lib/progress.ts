import {questions,type Question} from "./questions";
import {validVerdict,type Verdict} from "./verdict";

export const saveKey="ftcilliant.progress.v1";
export const roundSeconds=30;
export type Entry={roundNumber?:number;prompt:string;answer:string;verdict:Verdict};
export type Team={name:string;number:string};
export type Progress={
  team?:Team;
  run?:{start:number;length:number;duration:number;initialScore:number};seconds?:number;untimed?:boolean;deck:string[];round:number;score:number;answer:string;context:string;verdict:Verdict|null;
  canClarify:boolean;id:string;history:Entry[];paused:boolean
};
export function restore(key=saveKey): (Omit<Progress,"deck">&{deck:Question[]})|null {
  const raw=localStorage.getItem(key);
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


const teamPrefix="ftcilliant.team.";
export const teamKey=(number:string)=>teamPrefix+number;
export function savedTeams(){
  const teams:Team[]=[];
  for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i);
    if(!key?.startsWith(teamPrefix))continue;
    try{
      const team=restore(key)?.team;
      if(team?.name && team.number===key.slice(teamPrefix.length))teams.push(team);
    }catch{}
  }
  return teams.sort((a,b)=>Number(a.number)-Number(b.number));
}

export function openTeam(number:string){
  const key=teamKey(number);
  const raw=localStorage.getItem(key);
  if(!raw || restore(key)?.team?.number!==number)return false;
  localStorage.setItem(saveKey,raw);
  return true;
}
