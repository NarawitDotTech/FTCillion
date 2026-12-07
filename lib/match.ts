import type {Verdict} from "./verdict";

export const sides=["red","blue"] as const;
export type Side=typeof sides[number];
export const answerMs=30_000;
export const judgeGraceMs=23_000;
export type Team={number:string;name:string};
export type Station={team:Team;seen:number;score:number;result:Verdict|null};
export type MatchView={
  phase:"lobby"|"playing"|"finished"; id:string; round:number; total:number;
  question:string; deadline:number; revealUntil:number; serverTime:number;
  stations:Record<Side,Station|null>; reason?:string;
};
