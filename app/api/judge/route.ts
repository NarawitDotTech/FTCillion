import {questions} from "../../../lib/questions";
import {randomUUID} from "node:crypto";
import {sample,acceptedPlay,recordPlay} from "../../../lib/frequencies";
import {judge} from "../../../lib/jev";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const question = questions.find(([id]) => id === body?.questionId);
  if (!question || typeof body?.answer !== "string" || !body.answer.trim() || body.answer.length > 600) {
    return Response.json({error:"Enter a valid question ID and an answer of up to 600 characters."}, {status:400});
  }
  if (body.context !== undefined && (typeof body.context !== "string" || body.context.length > 400)) {
    return Response.json({error:"Use up to 400 characters for context."}, {status:400});
  }
  const id=body.submissionId ?? randomUUID();
  if(typeof id!=="string" || !/^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i.test(id)){
    return Response.json({error:"Invalid submission ID."},{status:400});
  }
  try {
    const answer=body.answer.trim();
    const prior=await acceptedPlay(id,question[0],answer);
    if(prior)return Response.json(prior);
    const history=await sample(question[0],answer);
    const result=await judge(question,answer,body.context?.trim(),history);
    return Response.json(result.tier==="Try again"?result:await recordPlay(id,question[0],answer,result));
  } catch (error) {
    console.error("Solo judge request failed", error instanceof Error ? error.message : "Unknown error");
    return Response.json({error:"Judging unavailable."}, {status:503});
  }
}
