import type {Verdict} from "./verdict";

export const rarityColors:Record<Exclude<Verdict["tier"],"Try again">,string>={
  Common:"#f0e1bb", Uncommon:"#8de59c", Rare:"#78ccff", "Deep Cut":"#c6a0ff",
  Schooler:"#ffac79", "Robotics Geeks":"#ff90ca", "1 in ftcliion":"#ffdf63"
};

export const levels=[
  {height:0,name:"Wildflower Meadow",sky:["#846d99","#e9abba","#ffdb93"],accent:"#ffdb93"},
  {height:8,name:"Mint Canopy",sky:["#478c9c","#85d6bc","#ffe49a"],accent:"#95f4c5"},
  {height:25,name:"Bluebell Clouds",sky:["#475cb0","#80b6ef","#d1ecff"],accent:"#a7d8ff"},
  {height:55,name:"Orchid Sky",sky:["#533b90","#b481da","#ffc1c0"],accent:"#e3a8ff"},
  {height:100,name:"Aurora Garden",sky:["#252b66","#3c838f","#acdfbb"],accent:"#a2ffe0"},
  {height:200,name:"Starlight Bloom",sky:["#211741","#51458a","#cc8bca"],accent:"#ffe595"}
] as const;

export function gardenAt(height:number){
  let index=0;
  while(index+1<levels.length && height>=levels[index+1].height)index++;
  return {...levels[index],number:index+1,next:levels[index+1]};
}
