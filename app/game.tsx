"use client";
import {useEffect, useRef, useState, useCallback, type CSSProperties} from "react";
import {DifficultyPicker} from "./difficulty-picker";
import {shuffle, difficultyNames, type Difficulty, type QuestionDecks, type Question} from "../lib/deck";
import {tiers, pollenByTier, pollinationMs, validVerdict, type Verdict} from "../lib/verdict";

import {restore,saveKey,roundSeconds,savedTeams,openTeam,teamKey,type Team,type Entry,type Progress} from "../lib/progress";
import {rarityColors,gardenAt} from "../lib/garden";
import {ShareCard} from "./share-card";
import {usePollenSound} from "./use-pollen-sound";
import {BeeSprite,TeamButtonContent} from "./bee-sprite";
import {Hive} from "./hive";

export default function Game({decks,archivedQuestions,sleeping,resumeOnLoad,reloadProfile}: {decks:QuestionDecks;archivedQuestions:Question[];sleeping:boolean;resumeOnLoad:boolean;reloadProfile:()=>void}) {
  const sound=usePollenSound();
  const [difficulty,setDifficulty] = useState<Difficulty>("easy");
  const [selectedMode,setSelectedMode] = useState<Difficulty>("easy");
  const [deck,setDeck] = useState(decks.easy);
  const [deckStart,setDeckStart] = useState(0);
  const [menu,setMenu] = useState(true);
  const [started,setStarted] = useState(false);
  const [score,setScore] = useState(0);
  const [flightStart,setFlightStart] = useState<number|null>(null);
  const diving = flightStart !== null;
  const garden = useRef<HTMLDivElement>(null);

  const launch = useRef<HTMLButtonElement>(null);
  const [round,setRound] = useState(0);
  const [answer,setAnswer] = useState("");
  const [context,setContext] = useState("");
  const [canClarify,setCanClarify] = useState(false);
  const [pending,setPending] = useState(false);
  const [failed,setFailed] = useState(false);
  const [verdict,setVerdict] = useState<Verdict|null>(null);
  const locked = useRef(false);
  const [paused,setPaused]=useState(false);
  const [reduced,setReduced]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync=()=>setReduced(media.matches);
    sync();media.addEventListener("change",sync);
    return ()=>media.removeEventListener("change",sync);
  },[]);
  const [run,setRun]=useState({start:0,length:7,duration:roundSeconds,initialScore:0});
  const [configuring,setConfiguring]=useState(false);
  const [countInput,setCountInput]=useState("7");
  const [timeInput,setTimeInput]=useState(String(roundSeconds));
  const finished=round-run.start>=run.length;
  const [seconds,setSeconds]=useState(roundSeconds);
  const [helpOpen,setHelpOpen]=useState(false);
  const [ready,setReady]=useState(false);
  const [saveError,setSaveError]=useState(false);
  const [submissionId,setSubmissionId]=useState("");
  const [history,setHistory]=useState<Entry[]>([]);
  const [team,setTeam]=useState<Team>();
  const [teamName,setTeamName]=useState("");
  const [teamNumber,setTeamNumber]=useState("");
  const [profiles,setProfiles]=useState<Team[]>([]);
  const [selectedTeam,setSelectedTeam]=useState("");
  const [profileError,setProfileError]=useState("");
  const log=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    try {
      const saved=restore(decks,archivedQuestions);
      setProfiles(savedTeams(decks,archivedQuestions));
      if(saved){
        setTeam(saved.team);
        setTeamName(saved.team?.name??"");setTeamNumber(saved.team?.number??"");
        const mode = saved.difficulty === "easy" ? "easy" : "hard";
        setDifficulty(mode);setSelectedMode(mode);
        const old=saved.run;
        const validRun=old && Number.isInteger(old.start) && old.start>=0 && old.start<=saved.round && Number.isInteger(old.length) && old.length>=1 && old.length<=decks[mode].length && Number.isInteger(old.duration) && old.duration>=5 && old.duration<=180 && Number.isSafeInteger(old.initialScore) && old.initialScore>=0 && old.initialScore<=saved.score;
        const session=validRun?old:{start:saved.round,length:7,duration:roundSeconds,initialScore:saved.score};
        if(resumeOnLoad && saved.round-session.start<session.length)setMenu(false);
        setRun(session);setCountInput(String(session.length));setTimeInput(String(session.duration));
        setSeconds(!saved.untimed && Number.isInteger(saved.seconds)?Math.min(session.duration,Math.max(0,saved.seconds!)):session.duration);
        setDeck(saved.deck);setDeckStart(saved.deckStart);setRound(saved.round);setScore(saved.score);setAnswer(saved.answer);
        setVerdict(saved.verdict);setContext(saved.context);setCanClarify(saved.canClarify);
        setHistory(saved.history);setPaused(saved.paused);setStarted(true);setSubmissionId(saved.id);
      }else setSubmissionId(crypto.randomUUID());
    }catch{setSubmissionId(crypto.randomUUID());setSaveError(true);}
    setReady(true);
  },[resumeOnLoad]);
  useEffect(()=>{
    if(!ready||!started)return;
    const snapshot:Progress={team,difficulty,run,deckStart,deck:deck.map(q=>q[0]),round,score,answer,context,verdict,seconds,canClarify,id:submissionId,history,paused};
    try{
      const raw=JSON.stringify(snapshot);
      localStorage.setItem(saveKey,raw);
      if(team)localStorage.setItem(teamKey(team.number),raw);
      setSaveError(false);
    }
    catch{setSaveError(true);}
  },[ready,started,deck,deckStart,round,score,answer,context,verdict,canClarify,submissionId,history,paused,seconds,run,team,difficulty]);
  const help = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const question = deck[(round-deckStart) % deck.length];
  const scored = Boolean(verdict && verdict.tier !== "Try again");
  useEffect(()=>{
    if(!menu)heading.current?.focus();
    else if(started)launch.current?.focus();
  },[round,menu,started]);
  useEffect(()=>{
    if(sleeping){
      setMenu(true);setConfiguring(false);setHelpOpen(false);setFlightStart(null);
    }
  },[sleeping]);
  const expired=seconds===0 && !scored;
  const ticking=ready && !sleeping && !menu && !helpOpen && !pending && !scored && seconds>0;
  const remaining=useRef(seconds);
  remaining.current=seconds;
  useEffect(()=>{
    if(!ticking)return;
    const end=Date.now()+remaining.current*1000;
    const tick=()=>setSeconds(Math.max(0,Math.ceil((end-Date.now())/1000)));
    const timer=window.setInterval(tick,150);
    return ()=>window.clearInterval(timer);
  },[ticking,round]);
  const gain = verdict && verdict.tier !== "Try again" ? pollenByTier[verdict.tier] : 0;
  useEffect(()=>{
    if(flightStart===null)return;
    if(paused||reduced){setFlightStart(null);return;}
    const timer=setTimeout(()=>setFlightStart(null), Math.max(0,flightStart+pollinationMs-performance.now()));
    return ()=>clearTimeout(timer);
  },[flightStart,paused,reduced]);
  function start(){setStarted(true);setMenu(false);}

  function switchTeam(number:string){
    try{
      if(openTeam(number,decks,archivedQuestions)){reloadProfile();return true;}
    }catch{}
    setProfileError("Could not open that team's save.");
    return false;
  }

  function beginRun(){
    const length=Number(countInput),duration=Number(timeInput);
    if(!Number.isInteger(length)||length<1||length>decks[selectedMode].length||!Number.isInteger(duration)||duration<5||duration>180)return;
    const name=teamName.trim(),number=teamNumber.trim().replace(/^0+(?=\d)/,"");
    if(!name||!/^\d{1,8}$/.test(number)||Number(number)===0){
      setProfileError("Enter a team name and a positive team number.");
      return;
    }
    setProfileError("");
    if(number!==team?.number && profiles.some(profile=>profile.number===number)){
      switchTeam(number);
      return;
    }
    setTeam({name,number});
    const index=started && !finished && scored?round+1:round;
    if(selectedMode!==difficulty || deck.length===1 || index-deckStart>=deck.length){
      setDeck(shuffle(decks[selectedMode],question[0]));setDeckStart(index);
    }
    setDifficulty(selectedMode);
    setRound(index);setRun({start:index,length,duration,initialScore:score});setSeconds(duration);
    setSubmissionId(crypto.randomUUID());setAnswer("");setContext("");setVerdict(null);setFailed(false);setCanClarify(false);
    setConfiguring(false);start();
  }
  async function submit() {
    if (!answer.trim() || locked.current || scored || expired) return;
    sound.prepare();
    locked.current = true;
    setPending(true); setFailed(false); setVerdict(null);
    try {
      const response = await fetch("/api/judge",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({questionId:question[0],answer,submissionId,context:context.trim() || undefined}),signal:AbortSignal.timeout(23000)});
      if (!response.ok) throw new Error();
      const result:unknown = await response.json();
      if (!validVerdict(result)) throw new Error();
      if(result.tier!=="Try again"){
        sound.play();
        setHistory(entries=>[...entries,{roundNumber:round+1,prompt:question[2],answer,verdict:result}]);
        setScore(value=>value+pollenByTier[result.tier]);
        if(!paused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) setFlightStart(performance.now());
      }
      setCanClarify(result.tier==="Try again");
      setVerdict(result);
    } catch {setFailed(true);}
    finally {locked.current=false;setPending(false);}
  }
  const next=useCallback(()=>{
    if (round+1-deckStart >= deck.length){setDeck(shuffle(decks[difficulty],question[0]));setDeckStart(round+1);}
    if(round-run.start+1>=run.length)setMenu(true);
    setSeconds(run.duration);setSubmissionId(crypto.randomUUID());setRound(round+1);setContext("");setCanClarify(false);setAnswer("");setVerdict(null);setFailed(false);
  },[round,deck,deckStart,run,decks,difficulty,question]);
  useEffect(()=>{
    if(ready && !sleeping && !menu && !helpOpen && expired && !pending && !locked.current)next();
  },[ready,sleeping,menu,helpOpen,expired,pending,next]);
  const level=gardenAt(score);
  const rank=verdict && verdict.tier!=="Try again"?tiers.findIndex(([name])=>name===verdict.tier)+1:0;
  const rarity=verdict && verdict.tier!=="Try again"?rarityColors[verdict.tier]:undefined;
  if(sleeping)return null;
  return <main data-motion={paused||reduced?"still":"on"} className={menu?"arcade home":"arcade playing"}>
    <Hive color={rarity} score={score} gain={gain} garden={garden} flightStart={flightStart} menu={menu} pending={pending} celebrating={scored&&!diving} still={paused||reduced}/>
    <header><div className="brand"><span className="honeylogo" aria-hidden="true"/>ftcilliant</div><nav>
      {menu&&<a className="match-link" href="/multiplayer">Red vs Blue</a>}
      {!menu&&<button disabled={pending||diving} onClick={()=>setMenu(true)}>Menu</button>}
      <button aria-label="Sound effects" aria-pressed={sound.enabled} disabled={pending} onClick={sound.toggle}>Sound {sound.enabled?"on":"off"}</button>
      <button onClick={()=>{setHelpOpen(true);help.current?.showModal();}}>How to play</button>
      <button aria-label={paused?"Resume animation":"Pause animation"} aria-pressed={paused} disabled={reduced} title={reduced?"Reduced motion enabled":paused?"Resume animation":"Pause animation"} onClick={()=>setPaused(v=>!v)}>{paused||reduced?"▶":"Ⅱ"}</button>
    </nav></header>
    {menu?<><section className="titlecard">
      <p className="kicker"><i/> BIOBUZZ ARCADE</p>
      <h1><span>Hive</span><br/>Dive</h1>
      <p className="tagline">Name something from the field or the workshop. The rarer your answer, the taller your flower grows.</p>
      {team&&<p className="run-summary">Team {team.number} · {team.name}</p>}
      {finished&&<p className="run-summary">Dive complete · {score-run.initialScore} pollen in {run.length} questions</p>}
      {(!started||finished||configuring)?<form className="run-setup" onSubmit={e=>{e.preventDefault();beginRun();}}>
        {!team&&<div><label>Team name<input name="teamName" maxLength={60} required value={teamName} onChange={e=>setTeamName(e.target.value)}/></label>
        <label>Team number<input name="teamNumber" inputMode="numeric" pattern="[0-9]{1,8}" maxLength={8} required value={teamNumber} onChange={e=>setTeamNumber(e.target.value)}/></label></div>}
        <DifficultyPicker value={selectedMode} onChange={mode=>{
          setSelectedMode(mode);
          if(Number(countInput)>decks[mode].length)setCountInput(String(decks[mode].length));
        }}/>
        <div><label>Questions<input type="number" min="1" max={decks[selectedMode].length} required value={countInput} onChange={e=>setCountInput(e.target.value)}/></label>
        <label>Seconds per answer<input type="number" min="5" max="180" required value={timeInput} onChange={e=>setTimeInput(e.target.value)}/></label></div>
        <button ref={launch} className="primary start" disabled={!ready} type="submit"><BeeSprite/> Start dive</button>
        {started&&!finished&&<button type="button" onClick={()=>setConfiguring(false)}>Cancel</button>}
      </form>:<><button ref={launch} className="primary start" disabled={!ready} onClick={start}><BeeSprite/> Resume dive</button>
      <button className="logbutton" onClick={()=>{setSelectedMode(difficulty);setCountInput(String(run.length));setConfiguring(true);}}>Set up new dive</button></>}
      {team&&<button className="team-button" onClick={()=>{
        try{localStorage.removeItem(saveKey);reloadProfile();}
        catch{setProfileError("Could not switch teams. Check this browser’s storage settings.");}
      }}><TeamButtonContent/></button>}
      {!team&&profiles.length>0&&<div className="team-picker"><label>Returning team<select value={selectedTeam} onChange={e=>setSelectedTeam(e.target.value)}>
        <option value="">Choose your team</option>{profiles.map(profile=><option key={profile.number} value={profile.number}>{profile.number} · {profile.name}</option>)}
      </select></label><button disabled={!selectedTeam} onClick={()=>switchTeam(selectedTeam)}>Open saved dive</button></div>}
      {profileError&&<p className="run-summary" role="alert">{profileError}</p>}
      {history.length>0&&<ShareCard score={score} history={history} runStart={run.start}/>}
      {started&&<button className="logbutton" onClick={()=>log.current?.showModal()}>Flight log · {score} pollen</button>}
    </section><footer><span>FTC ENGINEERING GAME</span><span>{decks[(!started||finished||configuring)?selectedMode:difficulty].length} QUESTIONS &nbsp; / &nbsp; 7 TIERS</span></footer></>:<>
      <div className="hud"><span>ROUND <b>{`${round-run.start+1}/${run.length}`}</b></span><progress className="round-clock" aria-label="Round time remaining" aria-valuetext={`${seconds} seconds remaining`} value={seconds} max={run.duration}/><span>POLLEN <b>{score} pts</b></span></div>
      <section key={round} className="transmission" aria-label="Current round">
        <p className="kicker"><i/>{difficultyNames[difficulty]} · {question[1]}</p><h2 ref={heading} tabIndex={-1}>{question[2]}</h2>
        <div aria-live="polite" aria-atomic="true">
          {diving&&<div className="result"><small>DELIVERING POLLEN</small><button onClick={()=>setFlightStart(null)}>Skip flight</button></div>}
          {verdict&&!diving&&<div className={rank?"result rarity":"result"} style={{"--rarity":rarity} as CSSProperties}>
            {rank>0&&<div className="rarity-sparks" aria-hidden="true">{Array.from({length:rank+3},(_,i)=><i key={i} style={{"--angle":(i*360/(rank+3))+"deg","--reach":(22+rank*4)+"px"} as CSSProperties}/>)}</div>}<small>{verdict.source==="bank"?"FIELD GUIDE ESTIMATE":"JEV AI’S ESTIMATE"}</small><h3>{verdict.tier}</h3>{gain>0&&<small>+{gain} POLLEN</small>}<p>{verdict.explanation}</p>{verdict.correctedAnswer&&<p className="spelling-note">Spelling corrected to <strong>{verdict.correctedAnswer}</strong>.</p>}</div>}
          {failed&&<p className="error">Judging unavailable.</p>}
        </div>
      </section>
      <div className="garden" ref={garden} aria-label={`Your flower has grown ${score} units.`}><span key={score} className="height-level" style={{color:level.accent}}>LV {level.number} · {level.name}
        {level.next?<><progress aria-label={`Progress to ${level.next.name}`} value={score-level.height} max={level.next.height-level.height}/><span>{level.next.height-score} pollen to {level.next.name}</span></>:<span>Highest level reached</span>}</span></div>
      <form className="controls" onSubmit={e=>{e.preventDefault();void submit();}}>
        {canClarify&&<div className="clarify"><label htmlFor="context">How does it fit? (optional)</label><input id="context" maxLength={400} readOnly={pending} value={context} onChange={e=>setContext(e.target.value)} placeholder="On our robot, we use it to…"/></div>}
        <label htmlFor="answer">Your answer</label><div className="inputrow">
        <input id="answer" autoComplete="off" maxLength={600} required readOnly={pending||scored||expired} value={answer} placeholder="Transmit your idea…" onChange={e=>{setAnswer(e.target.value);setSubmissionId(crypto.randomUUID());setContext("");setFailed(false);setVerdict(null);}}/>
        {scored?<button type="button" className="primary" disabled={diving} onClick={event=>{event.preventDefault();next();}}>{diving?"Pollinating…":round-run.start+1===run.length?"Finish dive":"Next question"}</button>:<button className="primary" disabled={pending||expired} type="submit">{pending?"Judging…":failed?"Retry judgment":"Judge my answer"}</button>}
        </div>
      </form></>}
    {saveError&&<p role="status">Device storage unavailable. Progress may be lost when you close this tab.</p>}
    <dialog ref={log} aria-labelledby="log-title"><div className="dialoghead"><h2 id="log-title">Flight log</h2><button onClick={()=>log.current?.close()}>Close</button></div>
      <p>{score} pollen · {history.length} accepted answers</p>
      {history.length===0?<p>Your first scored answer will appear here.</p>:<ol className="history">{history.slice().reverse().map((entry,i)=><li key={history.length-i}><small>ROUND {entry.roundNumber??history.length-i}</small><p>{entry.prompt}</p><strong>{entry.answer}</strong>{entry.verdict.correctedAnswer&&<p>Spelling corrected to {entry.verdict.correctedAnswer}.</p>}<p>{entry.verdict.tier} · {entry.verdict.explanation}</p></li>)}</ol>}
    </dialog>
    <dialog ref={help} onClose={()=>setHelpOpen(false)} aria-labelledby="help-title"><div className="dialoghead"><h2 id="help-title">How to play</h2><button className="help" onClick={()=>help.current?.close()}>Close</button></div><p>The timer bar empties in the time you choose. The clock pauses in the menu, during help and while judging. When the bar empties, the next question starts automatically. Give an unusual answer that fits the engineering question. A motor type or a specific motor model can both answer “Name a motor.” In BIOBUZZ, robots can place yellow POLLEN into a FLOWER from above. Here, your bee delivers it and each game point grows the flower one unit. A few words can earn any tier. Press Enter or select Judge my answer.</p><p>The field guide scores familiar ideas instantly. JEV AI judges new ideas using FTC references.</p><p>Your progress and flight log are saved in this browser. Anonymous answer counts across players help JEV AI estimate how often another team would give the same idea. Read its explanation, then choose Next question. If you see Try again, edit your answer or tell JEV AI how it fits.</p><dl>{tiers.map(([name,desc])=><div key={name}><dt style={{color:rarityColors[name]}}>{name} · {pollenByTier[name]} pollen</dt><dd>{desc}</dd></div>)}</dl><p>Judging references: <a href="https://ftc-resources.firstinspires.org/ftc/game">FIRST competition manual</a> and <a href="https://ftc-events.firstinspires.org/2026/awards">FTC Event Web season awards</a>.</p></dialog>
  </main>;
}
