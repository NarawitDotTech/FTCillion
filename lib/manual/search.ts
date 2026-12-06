import manual from "./biobuzz.json" with {type:"json"};

const stop = new Set("a an and are as at by can do for from how in is it name of on or our something that the this to use we what with would you your".split(" "));

function tokens(text:string) {
  return (text.toLowerCase().normalize("NFKD").match(/[a-z0-9]+/g) ?? [])
    .filter(term=>!stop.has(term))
    .map(term=>term.length>4 && term.endsWith("s") && !term.endsWith("ss") ? term.slice(0,-1) : term);
}

const frequencies = new Map<string,number>();
const index = manual.passages.map(passage=>{
  const words = tokens(passage.text);
  const counts = new Map<string,number>();
  for(const term of words) counts.set(term,(counts.get(term) ?? 0)+1);
  const heading = new Set(tokens(passage.heading));
  for(const term of new Set([...counts.keys(), ...heading])) frequencies.set(term,(frequencies.get(term) ?? 0)+1);
  return {passage,counts,heading,length:words.length};
});
const averageLength = index.reduce((total,doc)=>total+doc.length,0)/index.length;

// Prefer the player's term and exact equipment names. Question context breaks ties.
export function findManualPassages(question:string, answer:string, context="") {
  const weights=new Map<string,number>();
  for(const [text,weight] of [[question,.3],[context,1],[answer,3]] as const){
    for(const term of tokens(text)) weights.set(term,Math.max(weight,weights.get(term) ?? 0));
  }
  const phrase=answer.trim().toLowerCase();
  return index.map(doc=>{
    let score=0;
    for(const [term,weight] of weights){
      const count=(doc.counts.get(term) ?? 0)+(doc.heading.has(term)?2:0);
      if(!count)continue;
      const df=frequencies.get(term)!;
      const idf=Math.log(1+(index.length-df+.5)/(df+.5));
      score+=weight*idf*count/(count+1.2*(.25+.75*doc.length/averageLength));
    }
    if(phrase.length>=3 && doc.passage.text.toLowerCase().includes(phrase))score+=3;
    return {score,passage:doc.passage};
  }).filter(hit=>hit.score>0).sort((a,b)=>b.score-a.score).slice(0,5).map(hit=>hit.passage);
}
