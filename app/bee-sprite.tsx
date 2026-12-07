// A goggled worker bee. Each alliance has its own shell, visor and markings.
export function BeeSprite({side = "gold"}:{side?: "red" | "blue" | "gold"}) {
  const colors = {
    red: ["#ff666c","#b63854","#fff1ac"],
    blue: ["#67caff","#3570bd","#d3fff9"],
    gold: ["#ffcd56","#c28030","#c7f4ea"]
  }[side];
  return <svg className="bee-sprite" aria-hidden="true" viewBox="0 0 48 32" shapeRendering="crispEdges">
    <g className="bee-wings">
      <path fill="#83aebf" d="M11 13V9H7V5h2V2h7v3h3v5h3v4zM22 12V6h3V2h5v2h2v5h-4v4z"/>
      <path fill="#dbfff3" d="M10 5h5v3h3v4h-5V9h-3zM25 7h2V4h3v4h-3v3h-2z"/>
    </g>
    <path fill="#201c2e" d="M1 19h4v-4h3v-3h15v-2h6V7h2V4h3v5h-2v2h4V7h3V4h3v5h-3v4h3v3h3v9h-3v3h-7v2h-8v-2h-6v3h-4v-2h2v-3h-6v2h-3v-4H7v-3H1z"/>
    <path fill={colors[1]} d="M7 17h3v-3h6v10h-6v-2H7zm13-3h4v11h-4zm7-1h10v2h4v10h-5v3h-6v-3h-3z"/>
    <path fill={colors[0]} d="M8 17h3v-3h4v7h-5v-2H8zm12-3h4v8h-4zm8-1h9v2h4v7h-4v3h-7v-2h-2z"/>
    <path fill="#fff0c2" d="M11 14h4v2h-4zm9 0h4v2h-4zm10-1h5v2h-5z"/>
    <path fill="#282a43" d="M30 16h13v6h-3v2h-8v-2h-2z"/>
    <path fill={colors[2]} d="M32 17h9v3h-4v2h-4v-2h-1z"/>
    <path fill="white" d="M33 17h4v2h-4z"/>
    {side === "blue" && <path fill="#ecfff9" d="M11 18h5v2h-5z"/>}
  </svg>;
}

export function TeamButtonContent() {
  return <><span className="team-seal"><BeeSprite/></span><span>New team</span><span className="team-plus" aria-hidden="true">+</span></>;
}
