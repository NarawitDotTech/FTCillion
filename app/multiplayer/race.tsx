import {sides, type MatchView} from "../../lib/match";
import {pollenByTier} from "../../lib/verdict";
import {BeeSprite} from "../bee-sprite";

export function BeeRace({match}:{match: MatchView | null}) {
  const max = (match?.total || 7) * pollenByTier["1 in ftcliion"];
  // The opening stretch has more screen space so a single pollen is visible.
  const stops = [0, 7, 21, 49, max];
  function position(score: number) {
    for (let i = 1; i < stops.length; i++) {
      if (score <= stops[i]) return 25 * (i - 1 + (score - stops[i-1]) / (stops[i] - stops[i-1]));
    }
    return 100;
  }
  return <section className="bee-race" aria-label="Live pollen race">
    <div className="race-sky" aria-hidden="true"><i/><b/></div>
    <div className="race-banner"><span className="race-lamp"/>{match?.phase === "finished" ? "Final positions" : match?.phase === "playing" ? "Race in progress" : "Starting grid"}</div>
    <div className="race-lanes">{sides.map(side => {
      const seat = match?.stations[side];
      const score = seat?.score ?? 0;
      return <div className="race-lane" key={side} data-side={side}>
        <div className="race-name"><b>{side}</b><span>{seat ? "#" + seat.team.number + " · " + seat.team.name : "Open station"}</span><strong key={score}>{score} pollen</strong></div>
        <div className="race-course" aria-hidden="true"><div className="race-distance">
          <div className="race-trail" style={{width:position(score)+"%"}}/>
          <div className="racer" style={{left:position(score)+"%"}}><div className="racer-float"><BeeSprite side={side}/></div></div>
        </div></div>
      </div>;
    })}</div>
    <div className="race-scale" aria-hidden="true">{stops.map(stop=><span key={stop}>{stop}</span>)}</div>
  </section>;
}
