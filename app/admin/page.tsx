"use client";
import {useCallback,useEffect,useState} from "react";
import {roundLabel,sides,type MatchView,type Side,type Team} from "../../lib/match";

export default function Admin(){
  const [pin,setPin]=useState("");
  const [connected,setConnected]=useState(false);
  const [snapshot,setSnapshot]=useState<{match:MatchView;teams:Team[]}|null>(null);
  const [error,setError]=useState("");
  const call=useCallback(async(action:string,side?:Side)=>{
    try{
      const response=await fetch("/api/match",{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+pin},body:JSON.stringify({action,side})});
      const data=await response.json();
      if(!response.ok)throw Error(data.error);
      setSnapshot(previous=>!previous||data.match.serverTime>=previous.match.serverTime?data:previous);
      setConnected(true);setError("");
    }catch(e){setError(e instanceof Error?e.message:"Admin panel unavailable.");}
  },[pin]);
  useEffect(()=>{
    if(!connected)return;
    const timer=setInterval(()=>void call("admin"),2000);
    return ()=>clearInterval(timer);
  },[connected,call]);
  const match=snapshot?.match;
  return <main className="match-page">
    <nav><a href="/">Solo game</a><a href="/multiplayer">Red vs Blue</a></nav><h1>Booth admin</h1>
    {!connected?<form className="station-form" onSubmit={event=>{event.preventDefault();void call("admin");}}>
      <label>Admin passcode<input required type="password" autoComplete="current-password" value={pin} onChange={event=>setPin(event.target.value)}/></label>
      <button className="primary">Open admin panel</button>
    </form>:match&&<>
      <section className="station-round"><h2>Match</h2><p>{match.phase==="playing"?roundLabel(match.round):match.phase==="choosing"?`Waiting for the ${match.chooser} station to choose difficulty`:match.reason??"Waiting for teams"}</p>
        <button disabled={match.phase!=="playing" && match.phase!=="choosing"} onClick={()=>void call("end")}>Force end game</button>{" "}
        <button disabled={match.phase==="playing" || match.phase==="choosing"} onClick={()=>void call("reset")}>Open new match</button>{" "}
        <button onClick={()=>{setConnected(false);setSnapshot(null);setPin("");}}>Lock panel</button>
      </section>
      <h2>Devices</h2><div className="station-scoreboard">{sides.map(side=>{
        const device=match.stations[side];
        return <section key={side} data-side={side}><h3>{side} station</h3><p>{device?device.team.number+" · "+device.team.name:"Unassigned"}</p>
          {device&&<><p>{match.serverTime-device.seen<12_000?"Connected":"Offline"} · {device.score} pollen</p>
          <button onClick={()=>void call("release",side)}>Release {side} station</button></>}
        </section>;
      })}</div>
      <section className="station-round"><h2>All teams</h2>{snapshot.teams.length?<ul>{snapshot.teams.slice().sort((a,b)=>Number(a.number)-Number(b.number)).map(team=><li key={team.number}>{team.number} · {team.name}</li>)}</ul>:<p>No registered teams yet.</p>}</section>
    </>}
    {error&&<p role="alert">{error}</p>}
  </main>;
}
