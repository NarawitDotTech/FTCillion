"use client";
import {useCallback,useEffect,useRef,useState,type CSSProperties} from "react";
import {answerMs,regulationRounds,roundLabel,sides,type MatchView,type Side} from "../../lib/match";
import {rarityColors} from "../../lib/garden";

import {DifficultyPicker} from "../difficulty-picker";
import {difficultyNames,type Difficulty} from "../../lib/deck";
import {BeeSprite} from "../bee-sprite";
import {Finish} from "./finish";
import "./race.css";
import {BeeRace} from "./race";

type Device={side:Side;token:string};
const storage="ftcilliant.match.station";
export default function Multiplayer(){
  const [paused,setPaused] = useState(false);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setReduced(media.matches);
    sync();media.addEventListener("change",sync);
    return ()=>media.removeEventListener("change",sync);
  },[]);
  const [device,setDevice]=useState<Device|null>(null);
  const [match,setMatch]=useState<MatchView|null>(null);
  const [name,setName]=useState("");
  const [number,setNumber]=useState("");
  const [side,setSide]=useState<Side>("red");
  const [mode,setMode]=useState<Difficulty>("easy");
  const [answer,setAnswer]=useState("");
  const [context,setContext]=useState("");
  const [pending,setPending]=useState(false);
  const [error,setError]=useState("");
  const [now,setNow]=useState(0);
  const offset=useRef(0);
  const token=useRef("");
  useEffect(()=>{
    try{
      const saved=sessionStorage.getItem(storage);
      if(saved){const station=JSON.parse(saved) as Device;if(sides.includes(station.side)&&station.token){token.current=station.token;setDevice(station);}}
    }catch{}
  },[]);
  const call=useCallback(async(action:string,station:Device,details:Record<string,unknown>={})=>{
    try{
      const response=await fetch("/api/match",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action,...station,...details}),signal:AbortSignal.timeout(24_000)});
      const payload=await response.json();
      if(response.status===410){
        setDevice(null);setMatch(null);
        try{sessionStorage.removeItem(storage);}catch{}
      }
      if(!response.ok)throw Error(payload.error);
      const next:MatchView=payload.match;
      offset.current=next.serverTime-Date.now();
      setNow(next.serverTime);
      setMatch(previous=>!previous||next.serverTime>=previous.serverTime?next:previous);
      return true;
    }catch(e){setError(e instanceof Error?e.message:"Connection unavailable.");return false;}
  },[]);
  useEffect(()=>{
    if(!device)return;
    void call("poll",device);
    const interval=setInterval(()=>void call("poll",device),1500);
    const timer=setInterval(()=>setNow(Date.now()+offset.current),200);
    return ()=>{clearInterval(interval);clearInterval(timer);};
  },[device,call]);
  useEffect(()=>{setAnswer("");setContext("");setError("");},[match?.id,match?.round]);
  async function join(){
    setPending(true);setError("");
    token.current ||= Array.from(crypto.getRandomValues(new Uint8Array(18)), byte=>byte.toString(16).padStart(2,"0")).join("");
    const station={side,token:token.current};
    if(await call("join",station,{name,number})){
      setDevice(station);
      try{sessionStorage.setItem(storage,JSON.stringify(station));}catch{}
    }
    setPending(false);
  }
  async function choose(){
    if(!device || !match || pending)return;
    setPending(true);setError("");
    await call("choose",device,{id:match.id,difficulty:mode});
    setPending(false);
  }
  async function submit(){
    if(!device||!match||pending||!answer.trim())return;
    setPending(true);setError("");
    await call("answer",device,{id:match.id,round:match.round,answer,context:context.trim()||undefined});
    setPending(false);
  }
  const own=device&&match?.stations[device.side];
  const verdict=own?.result;
  const left=Math.max(0,(match?.deadline??0)-now);
  const canAnswer=match?.phase==="playing"&&!match.revealUntil&&left>0&&(!verdict||verdict.tier==="Try again");
  const still=paused||reduced;
  const lastRound=match && match.round+1>=regulationRounds;
  const tied=match && match.stations.red?.score===match.stations.blue?.score;
  const revealMessage=lastRound ? tied?"Scores tied. Tiebreaker up next.":"Final results shortly." : "Next question shortly.";
  return <main className="race-page" data-motion={still?"still":"on"}>
    <div className="race-top"><a className="brand" href="/"><span className="honeylogo" aria-hidden="true"/>ftcilliant</a>
      <nav aria-label="Game controls"><a href="/">Solo game</a><a href="/admin">Booth admin</a>
        <button disabled={reduced} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{reduced?"Reduced motion":paused?"Resume animation":"Pause animation"}</button></nav>
    </div>
    <div className="race-shell">
      <div className="race-intro"><p className="console-label">Multiplayer · Pollen race</p>
        <h1><span>Red</span> <small>vs</small> <em>Blue</em></h1>
        <p>Grow the taller flower in seven questions. Tied teams keep playing.</p>
      </div>
      <div className="race-layout">
        <BeeRace match={match} still={still}/>
        {!device ? <form className="race-console join-panel" onSubmit={event=>{event.preventDefault();void join();}}>
          <h2>Join the race</h2>
          <fieldset><legend>Choose your station</legend><div className="side-select">{sides.map(color=>
            <label key={color} data-side={color}>
              <input type="radio" name="station" checked={color===side} value={color} onChange={()=>setSide(color)}/>
              <BeeSprite side={color}/><span>{color}</span>
            </label>)}</div></fieldset>
          <label>Team name<input required maxLength={60} autoComplete="organization" value={name} onChange={event=>setName(event.target.value)}/></label>
          <label>Team number<input required pattern="[0-9]{1,8}" maxLength={8} inputMode="numeric" value={number} onChange={event=>setNumber(event.target.value)}/></label>
          <button className="primary" disabled={pending}>{pending?"Joining…":"Join match"}</button>
        </form> : match?.phase==="finished" ? <Finish key={match.id} match={match} side={device.side}/> :
        match?.phase==="choosing" ? <section className="race-console waiting-panel">
          <BeeSprite side={match.chooser??device.side}/><p className="console-label">{match.chooser} station chooses</p>
          {match.chooser===device.side ? <form onSubmit={event=>{event.preventDefault();void choose();}}>
            <h2>Pick the race difficulty</h2><DifficultyPicker value={mode} onChange={setMode} disabled={pending}/>
            <button className="primary" disabled={pending}>{pending?"Starting…":"Start race"}</button>
          </form> : <div role="status"><h2>Waiting for {match.chooser=== "red"?"Red":"Blue"}</h2><p>The other station is choosing the difficulty for both teams.</p></div>}
        </section> : match?.phase==="playing" ? <section key={match.round} className="race-console station-round" aria-label="Current round">
          <div className="round-meta"><span className="console-label" role="status">{difficultyNames[match.difficulty??"hard"]} · {roundLabel(match.round)}</span><b data-side={device.side}>{device.side} station</b></div>
          <progress aria-label="Time remaining" value={Math.min(left,answerMs)} max={answerMs}/>
          <h2>{match.question}</h2>
          {verdict&&<div className={verdict.tier==="Try again"?"result":"result rarity"} style={{"--rarity":verdict.tier==="Try again"?undefined:rarityColors[verdict.tier]} as CSSProperties} aria-live="polite">
            {answer && verdict.tier!=="Try again" && <p className="race-answer">Your answer · {answer}</p>}
            <small>{verdict.source==="bank"?"FIELD GUIDE ESTIMATE":"JEV AI’S ESTIMATE"}</small><h3>{verdict.tier}</h3><p>{verdict.explanation}</p>
            {verdict.correctedAnswer&&<p className="spelling-note">Spelling corrected to <strong>{verdict.correctedAnswer}</strong>.</p>}
          </div>}
          {canAnswer?<form onSubmit={event=>{event.preventDefault();void submit();}}>
            <label>Your answer<input required maxLength={600} readOnly={pending} value={answer} onChange={event=>{setAnswer(event.target.value);setContext("");}}/></label>
            {verdict?.tier==="Try again"&&<label>How does it fit? (optional)<input maxLength={400} readOnly={pending} value={context} onChange={event=>setContext(event.target.value)}/></label>}
            <button className="primary" disabled={pending}>{pending?"Judging…":"Judge my answer"}</button></form>:
            <p role="status">{match.revealUntil?revealMessage:"Waiting for the round to finish."}</p>}
        </section> : <section className="race-console waiting-panel" role="status">
          <BeeSprite side={device.side}/><p className="console-label">{device.side} station</p><h2>{match?"Ready to fly":"Connecting…"}</h2>
          {match&&<p>When both stations join, one player is picked at random to choose the difficulty.</p>}
        </section>}
      </div>
      {error&&<p className="race-error" role="alert">{error}</p>}
    </div>
  </main>;
}
