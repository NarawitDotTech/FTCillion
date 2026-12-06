import snapshot from "./event-awards.json";

export function eventEvidence(answer:string,context="") {
  const normalize=(s:string)=>s.toLowerCase().replace(/[^a-z0-9]+/g," ").trim();
  const terms=new Set(normalize(answer+" "+context).split(" "));
  const matches=snapshot.awards.map(row=>{
    const words=normalize(row.name).split(" ").filter(w=>!["award","place","by","sponsored"].includes(w));
    const count=words.filter(w=>terms.has(w)).length;
    return {row,score:count?count/words.length:0};
  }).filter(hit=>hit.score>0).sort((a,b)=>b.score-a.score).slice(0,4);
  return matches.length?{source:snapshot.source,asOf:snapshot.updated,listings:matches.map(m=>m.row)}:undefined;
}
