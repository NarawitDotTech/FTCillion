import {randomUUID,timingSafeEqual,createHash} from "node:crypto";
import {advance,change,currentQuestionId,fresh,inviteChooser,start,view} from "../../../lib/match-store";
import {questionById} from "../../../lib/questions";
import {judge} from "../../../lib/jev";
import {sample,recordPlay} from "../../../lib/frequencies";
import {pollenByTier,type Verdict} from "../../../lib/verdict";
import {sides} from "../../../lib/match";

const hash=(value:string)=>createHash("sha256").update(value).digest();
const failure=(error:string,status=409)=>Response.json({error},{status});

export async function POST(request:Request){
  const body=await request.json().catch(()=>null);
  if(!body || typeof body.action!=="string")return failure("Invalid request.",400);
  const side=sides.find(color=>color===body.side);
  const token=typeof body.token==="string"&&body.token.length<=80?body.token:"";
  const auth=request.headers.get("authorization")??"";
  const pin=process.env.FTCILLIANT_ADMIN_PIN;
  const admin=Boolean(pin && timingSafeEqual(hash(auth),hash("Bearer "+pin)));
  try{
    if(["admin","end","release","reset"].includes(body.action)){
      if(!admin)return failure(pin?"Incorrect admin passcode.":"Set FTCILLIANT_ADMIN_PIN on the server first.",401);
      return Response.json(await change((state,now)=>{
        if(body.action==="end" && (state.phase==="playing" || state.phase==="choosing")){
          state.phase="finished";state.reason="Ended by the booth admin";
        }
        if(body.action==="release" && side){
          if(state.phase==="playing"){state.phase="finished";state.reason="A station was disconnected by the booth admin";}
          if(state.phase==="choosing"){state.phase="lobby";state.chooser=null;}
          state.seats[side]=null;
        }
        if(body.action==="reset")Object.assign(state,fresh(state.teams),{reason:undefined,overtime:undefined});
        return {match:view(state,now),teams:Object.values(state.teams)};
      }));
    }
    if(!side || !token || !/^[a-f0-9-]{36}$/i.test(token))return failure("Choose a Red or Blue station.",400);
    if(body.action==="join"){
      const name=typeof body.name==="string"?body.name.trim():"";
      const number=typeof body.number==="string"?body.number.trim().replace(/^0+/,""):"";
      if(!name||name.length>60||!/^\d{1,8}$/.test(number))return failure("Enter your team name and number.",400);
      return await change((state,now)=>{
        if(state.seats[side]?.token===token)return Response.json({match:view(state,now,side)});
        if(state.phase!=="lobby")return failure("Ask the booth admin to open a new match.");
        if(state.seats[side])return failure("That station is assigned. Ask the admin to release it.");
        if(Object.values(state.seats).some(seat=>seat?.team.number===number||seat?.token===token))return failure("That team or device already has a station.");
        const team={name,number};
        state.teams[number]=team;
        state.seats[side]={team,token,seen:now,score:0,result:null,pending:false,done:false};
        inviteChooser(state,now);
        return Response.json({match:view(state,now,side)});
      });
    }
    if(body.action==="poll"){
      return await change((state,now)=>{
        const seat=state.seats[side];
        if(!seat||seat.token!==token)return failure("This station was released.",410);
        if(now-seat.seen>=2000)seat.seen=now;
        inviteChooser(state,now);
        return Response.json({match:view(state,now,side)});
      });
    }
    if(body.action==="choose"){
      const mode=body.difficulty;
      if(mode!=="easy" && mode!=="hard")return failure("Choose Easy or Hard.",400);
      return await change((state,now)=>{
        if(state.seats[side]?.token!==token)return failure("This station was released.",410);
        if(body.id!==state.id || state.chooser!==side)return failure("Only the selected station can choose the difficulty.",403);
        if(state.phase==="playing" && state.difficulty===mode)return Response.json({match:view(state,now,side)});
        if(state.phase!=="choosing")return failure("Difficulty selection has closed.");
        start(state,now,mode);
        return Response.json({match:view(state,now,side)});
      });
    }
    if(body.action!=="answer")return failure("Invalid request.",400);
    const answer=typeof body.answer==="string"?body.answer.trim():"";
    if(!answer||answer.length>600)return failure("Enter an answer of up to 600 characters.",400);
    if(body.context!==undefined && (typeof body.context!=="string" || body.context.length>400))return failure("Use up to 400 characters for context.",400);
    const reservation=await change((state,now)=>{
      const seat=state.seats[side];
      if(!seat||seat.token!==token||state.phase!=="playing"||body.id!==state.id||body.round!==state.round||now>=state.deadline||state.revealUntil||seat.pending||seat.done)return null;
      seat.pending=true;
      return {question:currentQuestionId(state),id:state.id,round:state.round};
    });
    if(!reservation)return failure("This round is closed or already has an answer.");
    const question=questionById.get(reservation.question)!;
    let verdict:Verdict|null=null;
    try{
      const result=await judge(question,answer,body.context?.trim(),await sample(question[0],answer));
      verdict=result.tier==="Try again"?result:await recordPlay(randomUUID(),question[0],answer,result);
    }catch(error){
      console.error("Match judging failed",error instanceof Error?error.message:"Unknown error");
    }
    const match=await change((state,now)=>{
      const seat=state.seats[side];
      if(seat?.token===token&&state.phase==="playing"&&state.id===reservation.id&&state.round===reservation.round&&seat.pending&&!state.revealUntil){
        seat.pending=false;
        seat.result=verdict;
        if(verdict && verdict.tier!=="Try again"){
          seat.score+=pollenByTier[verdict.tier];
          seat.done=true;
        }
        advance(state,now);
      }
      return view(state,now,side);
    });
    return verdict?Response.json({match}):failure("Judging unavailable. Try again if time remains.",503);
  }catch(error){
    console.error("Match request failed",error instanceof Error?error.message:"Unknown error");
    return failure("Match unavailable. Check the server and database configuration.",503);
  }
}
