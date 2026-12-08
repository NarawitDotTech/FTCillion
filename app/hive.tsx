"use client";
import type {RefObject} from "react";
import {brushes,landscape} from "./meadow-art";
import {PixelCanvas} from "./pixel-canvas";

import {pollinationMs} from "../lib/verdict";

import {gardenAt,levels,rarityColors} from "../lib/garden";

const petals=Object.values(rarityColors);
type Scene = {color?:string;score:number; gain:number; flightStart:number|null; garden:RefObject<HTMLDivElement|null>; menu:boolean; pending:boolean; celebrating:boolean; still:boolean};
function draw(canvas:HTMLCanvasElement,state:Scene,t:number,now:number) {
  const g=canvas.getContext("2d");if(!g)return;
  const w=canvas.width,h=canvas.height;
  const {rect,hash,bee,blossom}=brushes(g);
  const bounds=state.garden.current?.getBoundingClientRect();
  const screen=canvas.getBoundingClientRect();
  const base=state.menu||!bounds?h*.69:(bounds.bottom-screen.top)*h/screen.height-5;
  const room=state.menu?h*.32:(bounds?.height??160)*h/screen.height;
  const flowerX=Math.round(w*(state.menu?.76:.60));
  const progress=state.flightStart===null?1:Math.min(1,Math.max(0,(now-state.flightStart)/pollinationMs));
  const growth=Math.max(0,Math.min(1,(progress-.48)/.26));
  const units=state.score-state.gain*(1-growth);
  const stem=14+units*3;
  // Follow the blossom once the plant outgrows the view. Leaves keep moving up the stalk.
  const cameraLift=Math.max(0,stem-room*.63);
  const root=base+cameraLift, tip=base-Math.min(stem,room*.63);
  const horizon=Math.round(base+cameraLift);
  const level=gardenAt(units);
  const before=gardenAt(state.score-state.gain);
  function arrival(number:number){
    if(state.still || state.flightStart===null || number<=before.number)return 1;
    // Give the last threshold crossed time to unfold before the flight ends.
    const crossedAt=.48+.26*(levels[number-1].height-(state.score-state.gain))/state.gain;
    const f=Math.max(0,Math.min(1,(progress-crossedAt)/.25));
    return f*f*(3-2*f);
  }
  landscape(g,w,h,horizon,cameraLift,level,t);
  g.save();
  g.beginPath();g.rect(0,0,w,h);g.clip();
  rect(flowerX-2,tip,5,Math.min(root,h)-tip+1,"#294b42");
  rect(flowerX-1,tip,2,Math.min(root,h)-tip+1,"#9ebd65");
  for(let leaf=Math.max(0,Math.floor((root-h-8)/9));root-8-leaf*9>tip+3;leaf++){
    const y=root-8-leaf*9, side=leaf%2?1:-1;
    for(let j=0;j<6;j++)rect(flowerX+side*j*1.6,y-j,3,Math.min(4,j+1),j<4?"#578457":"#94ab68");
  }
  g.restore();
  if(root<h){rect(flowerX-12,root,25,2,"#594445");rect(flowerX-9,root-1,18,2,"#b39465");}
  // Flowering side branches stay beside the visible canopy as the camera climbs.
  for(let i=0;i<(level.number-1)*2;i++){
    const side=i%2?1:-1;
    const y=tip+12+Math.floor(i/2)*9;
    const open=arrival(2+Math.floor(i/2));
    const reach=(9+hash(i+16)*14)*side*open;
    for(let j=0;j<8;j++)rect(flowerX+reach*j/8,y-j*.8,4,2,"#609b68");
    blossom(flowerX+reach,y-7,.42*open,petals[(i+2)%petals.length]);
  }
  blossom(flowerX,tip,1,state.color??level.accent);
  const idleX=state.menu?w*.82:flowerX-Math.min(w*.24,53);
  const idleY=state.menu?Math.min(h*.38,tip-10):Math.max(base-room+10,tip-11);
  const clamp=(v:number)=>Math.max(0,Math.min(1,v));
  const travel=progress<.54?clamp(progress/.36):1-clamp((progress-.70)/.30);
  const ease=travel*travel*(3-2*travel);
  const mainX=idleX+(flowerX-idleX)*ease+Math.sin(t*.85)*2*(1-ease);
  const mainY=idleY+(tip-17-idleY)*ease-8*Math.sin(ease*Math.PI)+Math.sin(t*(state.pending?3:1.6))*1.6;
  if(state.flightStart!==null&&progress<.58){
    const fall=clamp((progress-.36)/.20);
    const x=mainX+(flowerX-mainX)*fall,y=mainY+6+(tip-mainY-6)*fall*fall;
    rect(x-2,y-2,5,5,"#b87829");rect(x-1,y-3,3,5,"#ffce42");rect(x-1,y-2,2,1,"#fff5ac");
  }
  if(state.flightStart!==null&&progress>.51&&progress<.94){
    const burst=(progress-.51)/.43;
    for(let i=0;i<9;i++){
      const angle=i*Math.PI*2/9;
      rect(flowerX+Math.cos(angle)*15*burst,tip+Math.sin(angle)*10*burst-4*burst,2,2,state.color??"#ffe697");
    }
  }
  bee(mainX,mainY,state.menu?1.85:1.05,t*(state.pending?1.65:1));
  const swarm=2+level.number;
  for(let i=0;i<swarm;i++){
    const settle=arrival(i-1);
    const home=w*(.08+.84*(i+.4)/swarm)+Math.sin(t*.65+i)*7;
    const edge=i%2?-14:w+14;
    const x=edge+(home-edge)*settle;
    const y=base-room*(.25+hash(i+8)*.45)+Math.cos(t*.9+i)*3;
    bee(x,y-12*Math.sin(settle*Math.PI),.42+(i%3)*.07,t+i,i%2===0,petals[(i+1)%petals.length]);
  }
}
export function Hive(props:Scene) {
  return <PixelCanvas scene={props} draw={draw} pixelSize={3} className="world"/>;
}
