"use client";
import {useEffect,useRef,type RefObject} from "react";

import {pollinationMs} from "../lib/verdict";

import {gardenAt,levels,rarityColors} from "../lib/garden";

const petals=Object.values(rarityColors);
type Scene = {color?:string;score:number; gain:number; flightStart:number|null; garden:RefObject<HTMLDivElement|null>; menu:boolean; pending:boolean; celebrating:boolean; still:boolean};
const sprite = [
"                kk     kk       ",
"                 kk   kk        ",
"                  kkkkk         ",
"        kkkkk   kkgggggkk       ",
"    kkkkgggggkkkgYYYYYYYgk      ",
"   kYYkkYYkkYYkgYYwwwwwwwgk     ",
"  kYYYkkYYkkYYkggkbbbbbbbk      ",
"kkgYYYkkYYkkYYkggkbWWbbWWbk     ",
"  kgYYkkYYkkYYkgYkbWWbbWWbk     ",
"   kggkkggkkggkgYYkbbbbbbk      ",
"    kkkggggggkkkgYYYggggk       ",
"       kkkkkk   kkggggkk        ",
"        kk  kk    kkkk          ",
"       kk    kk                 ",
];
const palette:Record<string,string>={k:"#292333",g:"#c67c2e",Y:"#ffd65f",w:"#fff0a5",b:"#394156",W:"#bdf8f2"};

function draw(canvas:HTMLCanvasElement,state:Scene,t:number,now:number) {
  const g=canvas.getContext("2d");if(!g)return;
  const w=canvas.width,h=canvas.height;
  const rect=(x:number,y:number,a:number,b:number,c:string)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.ceil(a),Math.ceil(b));};
  const hash=(n:number)=>{const f=Math.sin(n*12.9898)*43758.5453;return f-Math.floor(f);};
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
  const sky=g.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,level.sky[0]);sky.addColorStop(.51,level.sky[1]);sky.addColorStop(1,level.sky[2]);
  g.fillStyle=sky;g.fillRect(0,0,w,h);
  const sunX=w*.74,sunY=h*.40+Math.min(h*.12,cameraLift*.12);
  for(let y=-26;y<=26;y+=2){const dx=Math.sqrt(Math.max(0,26*26-y*y));rect(sunX-dx,sunY+y,dx*2,2,"#ffe2a1");}
  for(let i=0;i<19;i++){
    const x=(hash(i+4)*w+t*(.45+i%3*.35))%(w+70)-40;
    const y=(hash(i+9)*(h+26)+cameraLift*(.22+(i%3)*.19))%(h+26)-13;
    rect(x,y,16+i%6*5,2,"#edcfc6");rect(x+4,y-2,11+i%5*3,2,"#edcfc6");
  }
  if(horizon<h+45){
  for(let layer=0;layer<3;layer++){
    for(let x=0;x<w;x+=3){const wave=Math.sin(x/(37-layer*7)+layer)*.56+Math.sin(x/(17-layer*3)+layer*2)*.23+Math.sin(x/67)*.21;
      const y=horizon-(3-layer)*7-wave*(12-layer*2);
      rect(x,y,3,horizon-y+3,["#ab8e98","#8b8485","#68756c"][layer]);}
  }
  // Individual blossoms and grass clumps keep the surface readable at sprite scale.
  for(let i=0;i<w/2;i++){const x=hash(i+7)*w, stem=2+hash(i+11)*8;rect(x,horizon-stem,1,stem,"#536452");if(i%5===0){rect(x-1,horizon-stem,3,2,i%2?"#ffe398":"#eab5a0");rect(x,horizon-stem-1,1,1,"#fff0bd");}}
  const earth=Math.max(0,horizon);
  const soil=g.createLinearGradient(0,earth,0,h);soil.addColorStop(0,"#443342");soil.addColorStop(.58,"#302837");soil.addColorStop(1,"#201e2c");g.fillStyle=soil;g.fillRect(0,earth,w,h-earth);
  rect(0,horizon,w,2,"#d9c577");rect(0,horizon+2,w,3,"#776d49");
  const cell=12;
  for(let row=Math.max(0,Math.floor((-horizon-20)/21));row<(h-horizon)/21;row++){
    for(let col=-1;col<w/24;col++){
      const x=col*24+(row%2)*12,y=horizon+14+row*21,seed=hash(row*173+col+100);
      if(seed>.75){rect(x,y,3,1,"#655044");rect(x+3,y-1,2,1,"#655044");}
      const patch=Math.sin(col*.62+row*.4)+Math.cos(row*.8-col*.23);
      if(patch<.60||seed<.10)continue;
      const color=seed>.83?"#b78243":seed>.66?"#92663e":"#6b4e3d";
      const points=[[0,-cell],[7,-8],[11,-5],[11,5],[7,8],[0,cell],[-7,8],[-11,5],[-11,-5],[-7,-8]];
      g.beginPath();points.forEach(([dx,dy],i)=>{if(i)g.lineTo(x+dx,y+dy);else g.moveTo(x+dx,y+dy);});g.closePath();g.fillStyle=seed>.80?"#684834":"#372e35";g.fill();g.strokeStyle=color;g.lineWidth=1;g.stroke();
      if(seed>.80){rect(x-6,y+1,12,4,"#a86e39");rect(x-4,y+5,8,3,"#be8641");rect(x-4,y,4,1,"#edbf61");}
    }
  }
  // Wax ledges carry nectar pools and tiny indicator lamps through the deeper hive.
  for(let n=Math.max(0,Math.floor((-horizon-70)/53));n<(h-horizon)/53;n++){
    const x=hash(n+93)*(w-30),y=horizon+38+n*53;
    rect(x,y,24,2,"#966946");rect(x+3,y+2,16,2,"#65473b");
    rect(x+5,y-1,10,1,"#ecb857");rect(x+19,y-5,2,5,"#98734e");
    rect(x+18,y-7,4,2,Math.sin(t*2+n)>.1?"#eed493":"#aa885c");
  }
  }
  for(let i=0;i<38;i++){const x=(hash(i+122)*w+t*(1+i%3))%w,y=(hash(i+74)*h+Math.sin(t*.7+i)*3)%h;rect(x,y,i%6===0?2:1,1,i%4?"#c8a779":"#ffe8a0");}
  function bee(x:number,y:number,size:number,phase:number,flip=false,coat=palette.Y){
    g.save();g.translate(Math.round(x),Math.round(y));g.scale(flip?-size:size,size);
    const wingLift=Math.sin(phase*14)>0?2:0;
    rect(-3,-8-wingLift,3,6,"#96bec1");rect(-6,-10-wingLift,4,4,"#d1e6df");rect(-9,-11-wingLift,4,3,"#f7f1d7");rect(0,-10+wingLift,3,8,"#a9c7c6");rect(2,-13+wingLift,4,5,"#e4f1dc");
    sprite.forEach((line,j)=>{for(let i=0;i<line.length;i++){const c=line[i]==="Y"?coat:palette[line[i]];if(c)rect(i-15,j-6,1,1,c);}});
    g.restore();
  }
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
  function blossom(x:number,y:number,scale:number,color:string){
    g.save();g.translate(Math.round(x),Math.round(y));g.scale(scale,scale);
    for(let i=0;i<8;i++){
      const angle=i*Math.PI/4,dx=Math.cos(angle)*6,dy=Math.sin(angle)*4;
      rect(dx-4,dy-3,8,5,"#65465e");rect(dx-3,dy-4,6,5,color);rect(dx-2,dy-4,4,2,"#ffefd6");
    }
    rect(-5,-2,10,4,"#ae7439");rect(-4,-3,8,3,"#ffdb73");
    g.restore();
  }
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
export function Hive(props:Scene){
  const ref=useRef<HTMLCanvasElement>(null);
  const current=useRef(props);
  useEffect(()=>{current.current=props;},[props]);
  useEffect(()=>{
    const canvas=ref.current;if(!canvas)return;
    let id=0,t=0,last=0;
    let previous:Scene|null=null;
    function frame(now:number){
      const state=current.current;
      const dt=Math.min((now-last)/1000,.09);
      if(now-last>=1000/24){
        last=now;
        if(!state.still)t+=dt;
        const width=Math.max(1,Math.round(canvas!.clientWidth/3)),height=Math.max(1,Math.round(canvas!.clientHeight/3));
        const resized=canvas!.width!==width||canvas!.height!==height;
        if(resized){canvas!.width=width;canvas!.height=height;}
        if(!state.still||resized||state!==previous)draw(canvas!,state,t,now);
        previous=state;
      }
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);return ()=>cancelAnimationFrame(id);
  },[]);
  return <canvas ref={ref} className="world" aria-hidden="true"/>;
}
