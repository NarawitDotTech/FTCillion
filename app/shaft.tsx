"use client";
import {useEffect,useRef} from "react";

// Perspective projection keeps the pit geometry sharp at every viewport size.
function paint(canvas:HTMLCanvasElement, travel:number) {
  const context = canvas.getContext("2d");
  if (!context) return;
  const g=context;
  const {width:w,height:h}=canvas.getBoundingClientRect();
  if(!w||!h)return;
  const dpr=Math.min(devicePixelRatio||1,2);
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  }
  g.setTransform(dpr,0,0,dpr,0,0);
  const cx=w*.63,cy=h*.47,scale=Math.max(w*.60,h*.85);
  g.fillStyle="#141816";g.fillRect(0,0,w,h);
  function project(x:number,y:number,z:number){
    const angle=-.20;
    return [cx+(x*Math.cos(angle)-y*Math.sin(angle))*scale/z,cy+(x*Math.sin(angle)+y*Math.cos(angle))*scale/z];
  }
  function panel(points:number[][],fill:string,edge?:string){
    g.beginPath();points.forEach(([x,y,z],i)=>{const [px,py]=project(x,y,z);if(i)g.lineTo(px,py);else g.moveTo(px,py);});g.closePath();g.fillStyle=fill;g.fill();
    if(edge){g.strokeStyle=edge;g.lineWidth=.75;g.stroke();}
  }
  const offset=travel%1;
  for(let i=15;i>=0;i--){
    const z=.32+i-offset;
    if(z<.14)continue;
    for(let wall=0;wall<4;wall++){
      function face(x:number,y:number,d:number){for(let j=0;j<wall;j++)[x,y]=[-y,x];return [x,y,d];}
      function plate(x1:number,x2:number,y:number,a:number,b:number,color:string,edge?:string){
        panel([face(x1,y,a),face(x2,y,a),face(x2,y,b),face(x1,y,b)],color,edge);
      }
      const lum=Math.max(17,47-i*2)+(wall===0?7:0);
      const steel=(v:number)=>'rgb('+[lum+v,lum+v+3,lum+v+1].join(',')+')';
      plate(-1,1,1,z,z+1,steel(-8));
      for(const x of [-.96,-.46,.05,.55]){
        plate(x,x+.41,.99,z+.11,z+.90,steel(1),'#50554c');
        plate(x+.035,x+.36,.985,z+.17,z+.20,steel(-9));
        for(let k=0;k<4;k++)plate(x+.08,x+.34,.98,z+.52+k*.055,z+.54+k*.055,steel(-13));
      }
      for(const x of [-.83,.74]){
        plate(x,x+.10,.90,z,z+1,steel(13),steel(21));
        plate(x+.02,x+.07,.895,z+.17,z+.77,(i+wall)%3===0?'#ff9654':steel(-8));
      }
      panel([face(-1,1,z),face(1,1,z),face(.89,.89,z),face(-.89,.89,z)],steel(16),steel(30));
      plate(-.89,.89,.89,z,z+.08,steel(-7));
      for(let k=0;k<7;k++){
        const x=-.85+k*.25;
        panel([face(x,.914,z),face(x+.08,.914,z),face(x+.17,.98,z),face(x+.09,.98,z)],(i+wall)%3===0?'#d97c40':steel(-5));
      }
    }
  }
  const fog=g.createRadialGradient(cx,cy,0,cx,cy,scale*.29);
  fog.addColorStop(0,'rgba(255,165,86,.79)');fog.addColorStop(.09,'rgba(237,134,63,.37)');fog.addColorStop(.45,'rgba(217,121,63,.13)');fog.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=fog;g.fillRect(0,0,w,h);
}
export function Shaft({distance=0,onLand}:{distance?:number;onLand?:()=>void}){
  const canvas=useRef<HTMLCanvasElement>(null);
  useEffect(()=>{
    const el=canvas.current;if(!el)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let frame=0,travel=0,landed=false;
    const start=performance.now();
    function draw(now:number){
      const fraction=distance&&!reduced.matches?Math.min(1,(now-start)/(950+distance*190)):1;
      travel=distance*(fraction*fraction*(3-2*fraction));
      paint(el!,travel);
      if(fraction<1)frame=requestAnimationFrame(draw);
      else if(distance&&!landed){landed=true;onLand?.();}
    }
    draw(start);
    const observer=new ResizeObserver(()=>paint(el,travel));observer.observe(el);
    return ()=>{cancelAnimationFrame(frame);observer.disconnect();};
  },[distance,onLand]);
  return <canvas className="shaft" ref={canvas} aria-hidden="true"/>;
}
