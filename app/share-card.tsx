"use client";
import {useEffect,useRef,useState} from "react";
import {gardenAt,rarityColors} from "../lib/garden";
import {tiers} from "../lib/verdict";
import type {Entry} from "../lib/progress";

function renderCard(score:number,entry:Entry,scope:string){
  const canvas=document.createElement("canvas");
  canvas.width=860;
  const g=canvas.getContext("2d");
  if(!g)throw new Error("Canvas unavailable");
  const level=gardenAt(score);
  const tier=entry.verdict.tier;
  const color=tier==="Try again"?"#ffe8af":rarityColors[tier];
  function wrap(value:string,font:string){
    g!.font=font;
    const lines:string[]=[];
    let line="";
    for(const word of value.trim().split(/\s+/u)){
      const next=line?line+" "+word:word;
      if(g!.measureText(next).width<=732){line=next;continue;}
      if(line)lines.push(line);
      line="";
      for(const char of word){
        if(line && g!.measureText(line+char).width>732){lines.push(line);line="";}
        line+=char;
      }
    }
    if(line)lines.push(line);
    return lines;
  }
  const prompt=wrap(entry.prompt,"26px sans-serif");
  const answer=wrap(entry.answer,"bold 38px sans-serif");
  canvas.height=520+prompt.length*35+answer.length*48;
  const sky=g.createLinearGradient(0,0,860,300);
  level.sky.forEach((c,i)=>sky.addColorStop(i/2,c));
  g.fillStyle="#242132";g.fillRect(0,0,860,canvas.height);
  g.fillStyle=sky;g.fillRect(0,0,860,270);
  g.fillStyle="#201d30";g.fillRect(48,35,224,49);g.fillStyle="#ffdf74";g.font="bold 30px monospace";g.fillText("ftcilliant",65,69);
  g.fillStyle="#292338";g.font="bold 64px sans-serif";g.fillText(score.toLocaleString(),49,175,515);
  g.font="bold 19px monospace";g.fillText("POLLEN · FLOWER HEIGHT",53,213);
  function flower(x:number,y:number,size:number,petal:string){
    g!.fillStyle="#386b59";g!.fillRect(x-4,y,8,270-y);
    g!.fillStyle=petal;
    for(let i=0;i<8;i++){const angle=i*Math.PI/4;g!.fillRect(x+Math.cos(angle)*size-size*.46,y+Math.sin(angle)*size-size*.46,size*.92,size*.92);}
    g!.fillStyle="#ffdc67";g!.fillRect(x-size*.45,y-size*.45,size*.9,size*.9);
  }
  flower(710,104,31,"#ffbbd1");for(let i=0;i<level.number;i++)flower(605+i*32,203-i%3*16,10,["#baf3ec","#d9bbff","#ffc994"][i%3]);
  g.fillStyle="#fff1d1";g.font="bold 27px sans-serif";g.fillText("Level "+level.number+" · "+level.name,52,323);
  g.fillStyle=color;g.font="bold 18px monospace";g.fillText("RAREST ANSWER · "+scope.toUpperCase(),52,377);
  g.font="bold 39px sans-serif";g.fillText(tier,52,425);
  let y=476;g.font="26px sans-serif";g.fillStyle="#e3d8d7";
  for(const line of prompt){g.fillText(line,54,y);y+=35;}
  y+=12;g.fillStyle="#fff5dc";g.font="bold 38px sans-serif";
  for(const line of answer){g.fillText(line,54,y);y+=48;}
  return canvas;
}

export function ShareCard({score,history,runStart}:{score:number;history:Entry[];runStart:number}){
  const dialog=useRef<HTMLDialogElement>(null);
  const [open,setOpen]=useState(false);
  const [scope,setScope]=useState("This dive");
  const [picture,setPicture]=useState<{url:string;file:File}|null>(null);
  const [message,setMessage]=useState("");
  const current=history.filter(e=>e.roundNumber!==undefined&&e.roundNumber>runStart);
  const entries=scope==="This dive"?current:history;
  const rank=(e:Entry)=>tiers.findIndex(([name])=>name===e.verdict.tier);
  const best=entries.reduce<Entry|undefined>((top,e)=>!top||rank(e)>=rank(top)?e:top,undefined);
  useEffect(()=>{
    if(!open||!best)return;
    let active=true,url="";
    setPicture(null);setMessage("");
    try{
      renderCard(score,best,scope).toBlob(blob=>{
        if(!active)return;
        if(!blob){setMessage("Image unavailable. Close the card and try again.");return;}
        url=URL.createObjectURL(blob);
        setPicture({url,file:new File([blob],"ftcilliant-flower.png",{type:"image/png"})});
      },"image/png");
    }catch{setMessage("Image unavailable. Close the card and try again.");}
    return ()=>{active=false;if(url)URL.revokeObjectURL(url);};
  },[open,best,scope,score]);
  async function share(){
    if(!picture)return;
    try{await navigator.share({files:[picture.file],title:"ftcilliant"});}
    catch(err){if(!(err instanceof DOMException&&err.name==="AbortError"))setMessage("Use Save PNG to share the card as an image.");}
  }
  return <><button className="logbutton" onClick={()=>{setScope(current.length?"This dive":"All dives");setOpen(true);dialog.current?.showModal();}}>Share flower card</button>
    <dialog ref={dialog} onClose={()=>{setOpen(false);setPicture(null);}} aria-labelledby="share-title"><div className="dialoghead"><h2 id="share-title">Flower card</h2><button onClick={()=>dialog.current?.close()}>Close</button></div>
      <label className="card-scope">Rarest answer from <select value={scope} onChange={e=>setScope(e.target.value)}><option disabled={!current.length}>This dive</option><option>All dives</option></select></label>
      {best&&picture&&<><img className="share-preview" src={picture.url} alt={`Flower height ${score} pollen. ${best.verdict.tier}. ${best.prompt} ${best.answer}`}/>
      <div className="card-actions"><a className="primary" href={picture.url} download="ftcilliant-flower.png">Save PNG</a>{navigator.canShare?.({files:[picture.file]})&&<button onClick={share}>Share image</button>}</div></>}
      <p role="status">{message}</p>
    </dialog></>;
}
