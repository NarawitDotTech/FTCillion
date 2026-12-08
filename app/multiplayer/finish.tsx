"use client";
import {useEffect,useRef} from "react";
import {sides,type MatchView,type Side} from "../../lib/match";
import {BeeSprite} from "../bee-sprite";

export function Finish({match,side}:{match:MatchView;side:Side}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const title=match.winner ? match.winner===side?"Victory!":"Defeated" : "Match ended";
  const winner=match.winner && match.stations[match.winner];
  useEffect(()=>{
    const element=dialog.current;
    element?.showModal();
    return ()=>element?.close();
  },[match.id]);
  return <section className="race-console finish-panel">
    <p className="console-label">Final standings</p><h2>{winner ? winner.team.name+" wins" : title}</h2>
    <p>{match.reason}. The booth admin can open the next race.</p>
    <button className="primary" onClick={()=>dialog.current?.showModal()}>View result</button>
    <dialog className="race-result" ref={dialog} aria-labelledby="race-outcome" data-outcome={match.winner===side?"victory":"finished"}>
      <div className="result-crest" aria-hidden="true"><BeeSprite side={side}/></div>
      <p className="console-label">{side} station · Final result</p>
      <h2 id="race-outcome">{title}</h2>
      <p>{winner ? winner.team.name+" won the race with "+winner.score+" pollen." : match.reason+"."}</p>
      <div className="result-scores">{sides.map(color=><div key={color} data-side={color}>
        <span>{color} station</span><b>{match.stations[color]?.score??0}</b><span>pollen</span>
      </div>)}</div>
      <button autoFocus className="primary" onClick={()=>dialog.current?.close()}>View garden</button>
    </dialog>
  </section>;
}
