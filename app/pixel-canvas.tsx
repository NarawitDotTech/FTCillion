"use client";
import {useEffect,useRef} from "react";

export function PixelCanvas<T extends {still:boolean}>({scene,draw,pixelSize,className}:{
  scene:T;draw:(canvas:HTMLCanvasElement,state:T,time:number,now:number)=>void;pixelSize:number;className:string
}){
  const ref=useRef<HTMLCanvasElement>(null);
  const current=useRef(scene);
  useEffect(()=>{current.current=scene;},[scene]);
  useEffect(()=>{
    const canvas=ref.current;if(!canvas)return;
    let id=0,t=0,last=0;
    let previous:T|null=null;
    function frame(now:number){
      const state=current.current;
      const dt=Math.min((now-last)/1000,.09);
      if(now-last>=1000/24){
        last=now;
        if(!state.still)t+=dt;
        const width=Math.max(1,Math.round(canvas!.clientWidth/pixelSize)),height=Math.max(1,Math.round(canvas!.clientHeight/pixelSize));
        const resized=canvas!.width!==width||canvas!.height!==height;
        if(resized){canvas!.width=width;canvas!.height=height;}
        if(!state.still||resized||state!==previous)draw(canvas!,state,t,now);
        previous=state;
      }
      id=requestAnimationFrame(frame);
    }
    id=requestAnimationFrame(frame);return ()=>cancelAnimationFrame(id);
  },[draw,pixelSize]);
  return <canvas ref={ref} className={className} aria-hidden="true"/>;
}
