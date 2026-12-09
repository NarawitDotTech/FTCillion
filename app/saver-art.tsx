import type {CSSProperties} from "react";
import {BeeSprite} from "./bee-sprite";

export const scenes = ["orbit", "meadow", "honeycomb", "night-flight"] as const;
export type SaverScene = typeof scenes[number];

const coats = ["gold", "blue", "red"] as const;
const petals = ["#f6b487", "#e8a8cf", "#afa6e9", "#9edccd"];

function Flower({index}: {index:number}) {
  return <svg className="saver-flower" viewBox="0 0 30 48" shapeRendering="crispEdges"
    style={{left:(index*10+2)+"%", height:(12+(index*7)%13)+"%", "--delay":-index*.7+"s"} as CSSProperties}>
    <path fill="#47796a" d="M14 13h3v35h-3zM7 25h4v3h4v4h-4v-3H7zm10 10v-4h4v-3h5v4h-5v3z"/>
    <g fill={petals[index%4]}>
      <path d="M11 1h8v4h4v4h5v7h-5v4h-5v3h-7v-4H6v-4H2V9h6V5h3z"/>
      <path fill="#ffe899" d="M11 8h8v3h3v4h-4v2h-7v-3H8v-3h3z"/>
      <path fill="#fff6ce" d="M11 8h5v3h-5z"/>
    </g>
  </svg>;
}

function Honeycomb() {
  return <svg className="saver-comb" viewBox="0 0 240 64" preserveAspectRatio="xMidYMax slice">
    {Array.from({length:42},(_,i)=>{
      const row=Math.floor(i/14),col=i%14;
      return <g key={i} transform={`translate(${col*19+(row%2)*9} ${row*16+20})`}>
        <path fill="#302638" stroke="#79552f" d="M-5-9H5l5 9-5 9H-5l-5-9z"/>
        <path className="saver-honey" style={{"--delay":-(col*.6+row*1.2)+"s"} as CSSProperties}
          fill="#e7a44c" d="M-7 0h14L4 6h-8z"/>
      </g>;
    })}
  </svg>;
}

export function SaverArt({scene}: {scene:SaverScene}) {
  return <div className="saver-scene" data-scene={scene} aria-hidden="true">
    <div className="saver-glow"/>
    <div className="saver-pollen">{Array.from({length:30},(_,i)=><i key={i} style={{
      left:((i*37+7)%100)+"%",top:((i*53+9)%100)+"%",
      "--period":(9+i%7)+"s","--delay":-(i*1.7)+"s"
    } as CSSProperties}/>)}</div>
    {scene==="orbit" ? <div className="saver-orbit"><div className="saver-bee"><BeeSprite/></div></div> :
      <>
        {scene==="meadow" && Array.from({length:10},(_,i)=><Flower key={i} index={i}/>)}
        {scene==="honeycomb" && <Honeycomb/>}
        {coats.map((coat,i)=><div key={coat} className="saver-pilot" style={{
          "--delay":-(i*5.3+1)+"s","--lane":(10+i*9)+"%","--start":(10+i*30)+"%"
        } as CSSProperties}><BeeSprite side={coat}/></div>)}
      </>}
  </div>;
}
