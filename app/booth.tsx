"use client";
import {useEffect,useState} from "react";
import type {Question,QuestionDecks} from "../lib/deck";
import {saveKey} from "../lib/progress";
import {TeamButtonContent} from "./bee-sprite";
import Game from "./game";
import {SaverArt,scenes,type SaverScene} from "./saver-art";
import "./saver-art.css";

const idleMs=60_000;
const wakeDistance=25;

export default function Booth({decks,archivedQuestions}:{decks:QuestionDecks;archivedQuestions:Question[]}){
  const [entry,setEntry]=useState<"checking"|"choose"|"wake-choice"|"continue"|"new">("checking");
  const [profileVersion,setProfileVersion]=useState(0);
  const [sleeping,setSleeping]=useState(false);
  const [scene,setScene]=useState<SaverScene|null>(null);
  const [still,setStill]=useState(false);
  const [error,setError]=useState("");

  useEffect(()=>{
    const navigation=performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming|undefined;
    setEntry(navigation?.type==="reload"?"choose":"new");

    let remainingScenes:SaverScene[]=[];
    let previous:SaverScene|undefined;
    function nextScene(){
      if(!remainingScenes.length)remainingScenes=[...scenes];
      const choices=remainingScenes.filter(item=>item!==previous);
      const next=choices[Math.floor(Math.random()*choices.length)];
      remainingScenes.splice(remainingScenes.indexOf(next),1);
      previous=next;
      setScene(next);
    }
    const motion=window.matchMedia("(prefers-reduced-motion: reduce)");
    let sceneTimer=0;
    let paused=false;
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
      const game=document.querySelector(".arcade");
      if(game)paused=game.getAttribute("data-motion")==="still";
      setStill(paused);
      nextScene();
      sceneTimer=window.setInterval(()=>{
        if(!document.hidden && !paused && !motion.matches)nextScene();
      },24_000);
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
        clearInterval(sceneTimer);
        asleep=false;setEntry("wake-choice");setSleeping(false);
        timer=window.setTimeout(check,idleMs);
      }
      lastInput=Date.now();
    }
    const events=["pointermove","pointerdown","pointerup","keydown","wheel","input"];
    for(const name of events)window.addEventListener(name,input,true);
    timer=window.setTimeout(check,idleMs);
    return ()=>{
      clearTimeout(timer);clearInterval(sceneTimer);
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
    {(entry==="continue"||entry==="new")&&<Game key={profileVersion} reloadProfile={reloadProfile} decks={decks} archivedQuestions={archivedQuestions} sleeping={sleeping} resumeOnLoad={entry==="continue"}/>}
    {scene&&<div className="booth-saver" data-visible={sleeping} data-still={still} aria-hidden={!sleeping} inert={!sleeping}>
      <SaverArt key={scene} scene={scene}/>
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
