import "server-only";
import {getCloudflareContext} from "@opennextjs/cloudflare";
import {randomUUID} from "node:crypto";
import {questions,questionById} from "./questions";
import {shuffle} from "./deck";
import {answerMs,judgeGraceMs,sides,type MatchView,type Side,type Station,type Team} from "./match";

export type Seat=Station&{token:string;pending:boolean;done:boolean};
export type State={
  phase:MatchView["phase"];id:string;round:number;deck:string[];deadline:number;revealUntil:number;reason?:string;
  seats:Record<Side,Seat|null>;teams:Record<string,Team>;
};
type Row={version:number;state:string};
type Statement={bind(...values:unknown[]):Statement;first<T>():Promise<T|null>;run():Promise<{meta:{changes:number}}>};
type D1={prepare(sql:string):Statement};
const create="CREATE TABLE IF NOT EXISTS booth_match (id INTEGER PRIMARY KEY, version INTEGER NOT NULL, state TEXT NOT NULL)";
const seed="INSERT OR IGNORE INTO booth_match VALUES (1,0,?)";
const select="SELECT version,state FROM booth_match WHERE id=1";
const update="UPDATE booth_match SET version=version+1,state=? WHERE id=1 AND version=?";

export function fresh(teams:State["teams"]={}):State{
  return {phase:"lobby",id:randomUUID(),round:0,deck:[],deadline:0,revealUntil:0,seats:{red:null,blue:null},teams};
}
async function store(){
  let env: {FTCILLIANT_DB?:D1}|undefined;
  try{env=getCloudflareContext().env as unknown as typeof env;}catch{}
  if(env){
    const db=env.FTCILLIANT_DB;
    if(!db)throw Error("Missing FTCILLIANT_DB binding");
    return {
      async read(){return await db.prepare(select).first<Row>()??null;},
      async seed(state:string){await db.prepare(seed).bind(state).run();},
      async write(version:number,state:string){return (await db.prepare(update).bind(state,version).run()).meta.changes===1;}
    };
  }
  const db=(await import("./frequencies-local")).open();
  db.exec(create);
  return {
    async read(){return db.prepare(select).get() as Row|undefined??null;},
    async seed(state:string){db.prepare(seed).run(state);},
    async write(version:number,state:string){return db.prepare(update).run(state,version).changes===1;}
  };
}

export function advance(state:State,now:number){
  if(state.phase!=="playing")return;
  if(state.revealUntil){
    if(now<state.revealUntil)return;
    if(state.round+1>=state.deck.length){state.phase="finished";state.reason="Match complete";return;}
    state.round++;
    state.deadline=now+answerMs;
    state.revealUntil=0;
    for(const seat of Object.values(state.seats)){
      if(seat){seat.result=null;seat.done=false;seat.pending=false;}
    }
    return;
  }
  const seats=Object.values(state.seats);
  if(seats.every(seat=>seat?.done) || (now>=state.deadline && (!seats.some(seat=>seat?.pending)||now>=state.deadline+judgeGraceMs))){
    state.revealUntil=now+4500;
  }
}

export async function change<T>(operation:(state:State,now:number)=>T){
  const db=await store();
  for(let attempt=0;attempt<12;attempt++){
    const row=await db.read();
    if(!row){await db.seed(JSON.stringify(fresh()));continue;}
    const state=JSON.parse(row.state) as State;
    const now=Date.now();
    advance(state,now);
    const result=operation(state,now);
    const next=JSON.stringify(state);
    if(next===row.state || await db.write(row.version,next))return result;
  }
  throw Error("Match is busy. Try again.");
}

export function start(state:State,now:number){
  state.phase="playing";
  state.deck=shuffle(questions).slice(0,7).map(q=>q[0]);
  state.deadline=now+answerMs;
}
export function view(state:State,now:number,side?:Side):MatchView{
  const stations={red:null,blue:null} as MatchView["stations"];
  for(const color of sides){
    const seat=state.seats[color];
    if(seat)stations[color]={team:seat.team,seen:seat.seen,score:seat.score,result:side===color||state.revealUntil?seat.result:null};
  }
  return {phase:state.phase,id:state.id,round:state.round,total:state.deck.length,question:questionById.get(state.deck[state.round])?.[2]??"",deadline:state.deadline,revealUntil:state.revealUntil,serverTime:now,stations,reason:state.reason};
}
