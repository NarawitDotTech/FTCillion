"use client";
import {useCallback,useEffect,useRef,useState,type CSSProperties} from "react";
import {answerMs,sides,type MatchView,type Side} from "../../lib/match";
import {rarityColors} from "../../lib/garden";

import {BeeRace} from "./race";

type Device={side:Side;token:string};
const storage="ftcilliant.match.station";
export default function Multiplayer(){
  const [paused,setPaused] = useState(false);
  const [device,setDevice]=useState<Device|null>(null);
  const [match,setMatch]=useState<MatchView|null>(null);
  const [name,setName]=useState("");
  const [number,setNumber]=useState("");
  const [side,setSide]=useState<Side>("red");
  const [answer,setAnswer]=useState("");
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
  useEffect(()=>{setAnswer("");setError("");},[match?.id,match?.round]);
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
  async function submit(){
    if(!device||!match||pending||!answer.trim())return;
    setPending(true);setError("");
    await call("answer",device,{id:match.id,round:match.round,answer});
    setPending(false);
  }
  const own=device&&match?.stations[device.side];
  const verdict=own?.result;
  const left=Math.max(0,(match?.deadline??0)-now);
  const canAnswer=match?.phase==="playing"&&!match.revealUntil&&left>0&&(!verdict||verdict.tier==="Try again");
  const winner=match?.stations.red && match.stations.blue
    ? match.stations.red.score===match.stations.blue.score?"Tie":match.stations.red.score>match.stations.blue.score?"Red wins":"Blue wins"
    : "";
  return <main className="match-page racing" data-motion={paused?"still":"on"}>
    <nav><a href="/">Solo game</a><a href="/admin">Booth admin</a><button aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?"Resume animation":"Pause animation"}</button></nav>
    <h1><span>Red</span> vs <em>Blue</em></h1>
    <BeeRace match={match}/>
    {!device?<form className="station-form" onSubmit={event=>{event.preventDefault();void join();}}>
      <label>Team name<input required maxLength={60} value={name} onChange={event=>setName(event.target.value)}/></label>
      <label>Team number<input required pattern="[0-9]{1,8}" inputMode="numeric" value={number} onChange={event=>setNumber(event.target.value)}/></label>
      <label>Station<select value={side} onChange={event=>setSide(event.target.value as Side)}><option value="red">Red</option><option value="blue">Blue</option></select></label>
      <button className="primary" disabled={pending}>Join match</button>
    </form>:<>
      <p>You’re playing at the <strong>{device.side==="red"?"Red":"Blue"}</strong> station.</p>
      {match?.phase==="lobby"&&<p role="status">Waiting for both stations to connect.</p>}
      {match?.phase==="playing"&&<section key={match.round} className="station-round">
        <p>Question {match.round+1} of {match.total}</p>
        <h2>{match.question}</h2>
        <progress aria-label="Time remaining" value={Math.min(left,answerMs)} max={answerMs}/>
        {verdict&&<div className={verdict.tier==="Try again"?"result":"result rarity"} style={{"--rarity":verdict.tier==="Try again"?undefined:rarityColors[verdict.tier]} as CSSProperties} aria-live="polite">
          {answer && verdict.tier!=="Try again" && <p className="race-answer">Your answer · {answer}</p>}
          <small>{verdict.source==="bank"?"FIELD GUIDE ESTIMATE":"JEV AI’S ESTIMATE"}</small>
          <h3>{verdict.tier}</h3><p>{verdict.explanation}</p>
        </div>}
        {canAnswer?<form onSubmit={event=>{event.preventDefault();void submit();}}><label>Your answer<input required maxLength={600} readOnly={pending} value={answer} onChange={event=>setAnswer(event.target.value)}/></label><button className="primary" disabled={pending}>{pending?"Judging…":"Judge my answer"}</button></form>:
          <p role="status">{match.revealUntil?"Next question shortly.":"Waiting for the round to finish."}</p>}
      </section>}
      {match?.phase==="finished"&&<section className="station-round"><h2>{winner||"Match ended"}</h2><p>{match.reason}</p><p>The booth admin can open the next match.</p></section>}
    </>}
    {error&&<p role="alert">{error}</p>}
  </main>;
}
