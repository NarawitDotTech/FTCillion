"use client";
import {useEffect,useRef,useState} from "react";
import {gardenAt} from "../../lib/garden";
import {sides,type MatchView,type Side} from "../../lib/match";
import {pollinationMs} from "../../lib/verdict";
import {brushes,landscape} from "../meadow-art";
import {PixelCanvas} from "../pixel-canvas";
import {BeeSprite} from "../bee-sprite";

type Flight = {from:number;score:number;at:number};
type Flights = Record<Side,Flight>;
const resting = (score:number):Flight => ({from:score,score,at:0});
const clamp = (n:number) => Math.max(0,Math.min(1,n));
const colors = {red:"#ff796c",blue:"#63bcff"};
const accents = {red:"#ffad9a",blue:"#a7e5ff"};

function drawGarden(canvas:HTMLCanvasElement,scene:{flights:Flights;still:boolean},t:number,now:number) {
  const g=canvas.getContext("2d");
  if(!g)return;
  const w=canvas.width,h=canvas.height;
  const {rect,bee,blossom,hash}=brushes(g);
  function pose(side:Side) {
    const {from,score,at}=scene.flights[side];
    const progress=scene.still || !at ? 1 : clamp((now-at)/pollinationMs);
    const growth=clamp((progress-.52)/.32);
    return {progress,height:from+(score-from)*growth};
  }
  const red=pose("red"),blue=pose("blue");
  const highest=Math.max(red.height,blue.height);
  const ground=Math.round(h*.84);
  landscape(g,w,h,ground,0,gardenAt(highest),t);

  // Small wildflowers and tufts sit behind the two teams' larger plants.
  for(let i=0;i<Math.ceil(w/6);i++){
    const x=hash(i+40)*w,y=ground+hash(i+42)*4;
    const length=3+Math.floor(hash(i+70)*7);
    rect(x,y-length,1,length,"#587353");
    if(i%3===0)blossom(x,y-length,.21,["#f9b598","#f6d57e","#cfaef4"][Math.floor(i/3)%3]);
  }
  for(const side of sides){
    const isRed=side==="red";
    const {progress,height}=isRed?red:blue;
    const x=w*(isRed?.27:.73);
    const y=ground-20-height*Math.min(2.7,(ground-56)/Math.max(1,highest));
    const phase=t*(isRed?.93:1.09)+(isRed?0:1.8);
    const stemLength=ground-y;
    rect(x-2,y,5,stemLength,"#365548");rect(x-1,y,2,stemLength,"#92b761");
    const leaves=Math.min(10,Math.floor(stemLength/8));
    for(let i=0;i<leaves;i++){
      const by=ground-5-i*(stemLength-7)/leaves;
      const dx=i%2?1:-1;
      for(let j=0;j<6;j++)rect(x+dx*(j+1)*1.5,by-j,3,3,j<3?"#628b52":"#9bc565");
      if(i%3===1 && height>=7)blossom(x+dx*10,by-7,.45,accents[side]);
    }
    // A cluster of blocky petals rocks as the pollen lands.
    const bounce=progress>.5&&progress<.85?Math.sin((progress-.5)/.35*Math.PI)*2:0;
    blossom(x,y+bounce,1.1+Math.min(.35,height*.008),colors[side]);
    const radius=Math.min(w*.12,29);
    const patrolX=x+Math.cos(phase)*radius;
    const patrolY=y-25+Math.sin(phase*1.7)*6;
    const approach=progress<.55?clamp(progress/.38):1-clamp((progress-.69)/.31);
    const ease=approach*approach*(3-2*approach);
    const bx=patrolX+(x-patrolX)*ease;
    const by=Math.max(18,patrolY+(y-17-patrolY)*ease-7*Math.sin(ease*Math.PI));
    const faceLeft=ease>.35?!isRed:Math.sin(phase)>.05;
    bee(bx,by,Math.min(1.32,w/190),t*1.1,faceLeft,colors[side]);
    if(progress<.58){
      const fall=clamp((progress-.37)/.2);
      const py=by+7+(y-by-7)*fall*fall;
      rect(bx-2,py-2,5,5,"#bd7a38");rect(bx-1,py-3,3,5,"#ffdf67");
    }
    if(progress>.52&&progress<.95){
      const burst=(progress-.52)/.43;
      for(let i=0;i<12;i++){
        const angle=i*Math.PI/6;
        rect(x+Math.cos(angle)*(6+17*burst),y+Math.sin(angle)*13*burst-4*burst,2,2,i%2?accents[side]:"#fff4ac");
      }
    }
  }
}

export function BeeRace({match,still}:{match:MatchView|null;still:boolean}) {
  const red=match?.stations.red?.score??0,blue=match?.stations.blue?.score??0;
  const id=match?.id;
  const previous=useRef({id,red,blue});
  const [flights,setFlights]=useState<Flights>(()=>({red:resting(red),blue:resting(blue)}));
  useEffect(()=>{
    const prior=previous.current;
    previous.current={id,red,blue};
    const now=performance.now();
    setFlights(current=>{
      function update(side:Side,score:number){
        if(prior.id!==id || score<prior[side])return resting(score);
        return score>prior[side]?{from:prior[side],score,at:now}:current[side];
      }
      return {red:update("red",red),blue:update("blue",blue)};
    });
  },[id,red,blue]);
  const difference=Math.abs(red-blue);
  const status=!match || (match.phase==="lobby" || match.phase==="choosing") ? "Starting meadow" : match.phase==="finished" ? "Final garden" : "Live garden";
  return <section className="race-arena" aria-label="Live pollen race">
    <div className="arena-scores">{sides.map(side=>{
      const station=match?.stations[side];
      return <div className="arena-score" data-side={side} key={side}>
        <span className="arena-team"><BeeSprite side={side}/>{side} station{station&&" · #"+station.team.number}</span>
        <strong>{station ? station.team.name : "Open station"}</strong>
        <span className="arena-points"><b key={station?.score}>{station?.score??0}</b> pollen</span>
      </div>;
    })}</div>
    <PixelCanvas scene={{flights,still}} draw={drawGarden} pixelSize={2} className="race-meadow"/>
    <div className="arena-caption"><span><i/>{status}</span><strong aria-live="polite">{match?.phase==="playing"||match?.phase==="finished" ? difference ? (red>blue?"Red":"Blue")+" leads by "+difference : "Level on pollen" : "Red vs Blue"}</strong></div>
  </section>;
}
