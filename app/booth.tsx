"use client";
import {useEffect,useState,type CSSProperties} from "react";
import type {Question} from "../lib/deck";
import {saveKey} from "../lib/progress";
import {TeamButtonContent} from "./bee-sprite";
import Game from "./game";

const idleMs=60_000;
const wakeDistance=25;

export default function Booth({initialDeck,archivedQuestions}:{initialDeck:Question[];archivedQuestions:Question[]}){
  const [entry,setEntry]=useState<"checking"|"choose"|"wake-choice"|"continue"|"new">("checking");
  const [profileVersion,setProfileVersion]=useState(0);
  const [sleeping,setSleeping]=useState(false);
  const [saverReady,setSaverReady]=useState(false);
  const [still,setStill]=useState(false);
  const [error,setError]=useState("");

  useEffect(()=>{
    const navigation=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
    setEntry(navigation?.type==="reload"?"choose":"new");

    let lastInput=Date.now();
    let timer=0;
    let asleep=false;
    let position:{x:number;y:number}|undefined;
    let anchor:typeof position;
    function check(){
      const left=idleMs-(Date.now()-lastInput);
      if(left>0){timer=window.setTimeout(check,left);return;}
      asleep=true;
      anchor=position;
      setStill(document.querySelector(".arcade")?.getAttribute("data-motion")==="still");
      setSaverReady(true);
      setSleeping(true);
    }
    function input(event:Event){
      let moved=false;
      if(event instanceof PointerEvent && event.pointerType==="mouse"){
        position={x:event.clientX,y:event.clientY};
        if(asleep && event.type==="pointermove"){
          anchor??=position;
          moved=Math.hypot(position.x-anchor.x,position.y-anchor.y)>=wakeDistance;
        }
      }
      if(asleep){
        const touch=event instanceof PointerEvent && event.pointerType!=="mouse" && event.type==="pointerup";
        const key=event instanceof KeyboardEvent && !event.repeat && ["Enter"," ","Escape","Tab"].includes(event.key);
        if(!moved&&!touch&&!key)return;
        event.preventDefault();event.stopPropagation();
        asleep=false;setEntry("wake-choice");setSleeping(false);
        timer=window.setTimeout(check,idleMs);
      }
      lastInput=Date.now();
    }
    const events=["pointermove","pointerdown","pointerup","keydown","wheel","input"];
    for(const name of events)window.addEventListener(name,input,true);
    timer=window.setTimeout(check,idleMs);
    return ()=>{
      clearTimeout(timer);
      for(const name of events)window.removeEventListener(name,input,true);
    };
  },[]);

  useEffect(()=>{
    const held=new Set<string>();
    let enabled=false;
    let requesting=false;

    async function fullscreen(){
      if(!enabled || requesting || document.fullscreenElement || !document.fullscreenEnabled)return;
      requesting=true;
      try{
        await document.documentElement.requestFullscreen();
        if(!enabled && document.fullscreenElement)await document.exitFullscreen();
      }catch{
        // A browser can deny the request. The next click can retry.
      }finally{requesting=false;}
    }

    function keyDown(event:KeyboardEvent){
      const key=event.key.toLowerCase();
      if(key!=="y" && key!=="k")return;
      const target=event.target;
      if(event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey ||
        (target instanceof HTMLElement && (target.isContentEditable || target.closest("input,textarea,select"))))return;
      held.add(key);
      if(!held.has("y") || !held.has("k"))return;
      event.preventDefault();
      enabled=!enabled;
      if(enabled)void fullscreen();
      else if(document.fullscreenElement)void document.exitFullscreen().catch(()=>{});
    }

    const keyUp=(event:KeyboardEvent)=>held.delete(event.key.toLowerCase());
    const reset=()=>held.clear();
    window.addEventListener("keydown",keyDown);
    window.addEventListener("keyup",keyUp);
    window.addEventListener("blur",reset);
    window.addEventListener("click",fullscreen,true);
    return ()=>{
      window.removeEventListener("keydown",keyDown);
      window.removeEventListener("keyup",keyUp);
      window.removeEventListener("blur",reset);
      window.removeEventListener("click",fullscreen,true);
    };
  },[]);

  function reloadProfile(){
    setEntry("new");
    setProfileVersion(value=>value+1);
  }

  function switchTeams(){
    try{
      localStorage.removeItem(saveKey);
      setEntry("new");
    }catch{setError("Could not switch teams. Check this browser’s storage settings or choose Continue.");}
  }
  return <>
    {(entry==="continue"||entry==="new")&&<Game key={profileVersion} reloadProfile={reloadProfile} initialDeck={initialDeck} archivedQuestions={archivedQuestions} sleeping={sleeping} resumeOnLoad={entry==="continue"}/>}
    {saverReady&&<div className="booth-saver" data-visible={sleeping} data-still={still} aria-hidden={!sleeping} inert={!sleeping}>
      <div className="saver-glow" aria-hidden="true"/>
      <div className="saver-pollen" aria-hidden="true">{Array.from({length:30},(_,i)=><i key={i} style={{
        left:((i*37+7)%100)+"%",top:((i*53+9)%100)+"%",
        "--period":(9+i%7)+"s","--delay":-(i*1.7)+"s"
      } as CSSProperties}/>)}</div>
      <div className="saver-orbit" aria-hidden="true"><div className="saver-bee"><svg viewBox="0 0 36 25" fill="none" shapeRendering="crispEdges">
        <g className="saver-wing" fill="#c4f4eb"><path d="M14 11V6H9V2H4v5h4v3z"/><path d="M16 10V4h4V1h4v5h-3v4z"/></g>
        <path fill="#282336" d="M1 14h4v-3h4V9h17v2h5v3h3v6h-4v3H10v-2H5v-4H1z"/>
        <path fill="#ffcf58" d="M6 13h5v7H7zm9-2h4v10h-4zm8 0h4v2h4v6h-3v2h-5z"/>
        <path fill="#bff9ff" d="M25 14h7v3h-7z"/><path fill="#fff3bc" d="M9 11h3v2H9z"/>
      </svg></div></div>
      <h1>ftcilliant</h1>
    </div>}
    {!sleeping&&(entry==="choose"||entry==="wake-choice")?<main className="booth-choice" data-still={still}><section aria-labelledby="booth-title">
        <p className="kicker">ftcilliant</p><h2 id="booth-title">Continue the saved game?</h2>
        <p>Continue the current game or switch teams.</p>
        <div><button className="primary" autoFocus onClick={()=>setEntry(entry==="wake-choice"?"new":"continue")}>Continue</button><button className="team-button" onClick={switchTeams}><TeamButtonContent/></button></div>
        {error&&<p role="alert">{error}</p>}
      </section></main>:null}
  </>;
}
