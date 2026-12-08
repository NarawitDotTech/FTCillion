import {frequencyKey,oldFrequencyKeys} from "./bank/lookup";
import "server-only";
import {getCloudflareContext} from "@opennextjs/cloudflare";
import {createHmac,randomBytes} from "node:crypto";
import {validVerdict,type Verdict} from "./verdict";

type Statement={bind(...values:unknown[]):Statement;first<T>():Promise<T|null>;run():Promise<unknown>};
type Database={prepare(sql:string):Statement};
async function binding():Promise<Database|null>{
  let environment: {FTCILLIANT_DB?:Database};
  try {
    environment=(await getCloudflareContext()).env as unknown as {FTCILLIANT_DB?:Database};
  } catch {
    return null;
  }
  if(!environment.FTCILLIANT_DB)throw Error("Missing FTCILLIANT_DB binding");
  return environment.FTCILLIANT_DB;
}
async function local(){return import("./frequencies-local");}
async function saltFor(db:Database){
  await db.prepare("INSERT OR IGNORE INTO config (key,value) VALUES ('salt',?)").bind(randomBytes(32).toString("hex")).run();
  const row=await db.prepare("SELECT value FROM config WHERE key='salt'").first<{value:string}>();
  if(!row)throw Error("Missing database salt");
  return row.value;
}
function digest(salt:string,question:string,idea:string) {
  return createHmac("sha256",salt).update(question+"\0"+idea).digest("hex");
}
async function key(db:Database, question:string, answer:string) {
  return digest(await saltFor(db),question,frequencyKey(question,answer));
}
export async function sample(question:string,answer:string){
  const db=await binding();if(!db)return (await local()).sample(question,answer);
  const idea=await key(db,question,answer);
  const row=await db.prepare("SELECT count(*) AS total, count(CASE WHEN idea=? THEN 1 END) AS matches FROM plays WHERE question=?").bind(idea,question).first<{total:number;matches:number}>();
  if(!row)throw Error("Database unavailable");
  return row;
}
export async function acceptedPlay(id:string,question:string,answer:string):Promise<Verdict|undefined>{
  const db=await binding();if(!db)return (await local()).acceptedPlay(id,question,answer);
  const row=await db.prepare("SELECT question,idea,verdict FROM plays WHERE submission=?").bind(id).first<{question:string;idea:string;verdict:string}>();
  if(!row)return;
  const salt=await saltFor(db);
  const {keyVersion,...verdict}=JSON.parse(String(row.verdict));
  if(!validVerdict(verdict))throw Error("Invalid saved verdict");
  const keys=[frequencyKey(question,answer)];
  if(keyVersion===undefined)keys.push(...oldFrequencyKeys(question,answer));
  if(row.question!==question || !keys.some(key=>row.idea===digest(salt,question,key)))throw Error("Conflicting submission");
  return verdict;
}
export async function recordPlay(id:string,question:string,answer:string,verdict:Verdict){
  const db=await binding();if(!db)return (await local()).recordPlay(id,question,answer,verdict);
  await db.prepare("INSERT OR IGNORE INTO plays VALUES (?,?,?,?)").bind(id,question,await key(db,question,answer),JSON.stringify({...verdict,keyVersion:2})).run();
  const result=await acceptedPlay(id,question,answer);if(!result)throw Error("Missing verdict");return result;
}
