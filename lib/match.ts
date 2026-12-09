import type {Difficulty} from "./deck";
import type {Verdict} from "./verdict";

export const sides=["red","blue"] as const;
export type Side=typeof sides[number];
export const regulationRounds=7;
export function roundLabel(round:number) {
  return round < regulationRounds ? `Question ${round+1} of ${regulationRounds}` : `Tiebreaker ${round-regulationRounds+1}`;
}
export const answerMs=30_000;
export const judgeGraceMs=23_000;
export type Team={number:string;name:string};
export type Station={team:Team;seen:number;score:number;result:Verdict|null};
export type MatchView={
  phase:"lobby"|"choosing"|"playing"|"finished"; chooser:Side|null; difficulty:Difficulty|null; id:string; round:number; total:number;
  question:string; deadline:number; revealUntil:number; serverTime:number;
  stations:Record<Side,Station|null>; winner:Side|null; reason?:string;
};
