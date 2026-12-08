import {frequencyKey,oldFrequencyKeys} from "./bank/lookup";
import "server-only";
import {DatabaseSync} from "node:sqlite";
import {createHmac,randomBytes} from "node:crypto";
import {mkdirSync} from "node:fs";
import {dirname,resolve} from "node:path";
import {validVerdict,type Verdict} from "./verdict";

let database: DatabaseSync;
let secret: string;
export function open() {
  if(database)return database;
  const path=resolve(/* turbopackIgnore: true */ process.env.FTCILLIANT_DB_PATH || ".data/frequencies.sqlite");
  mkdirSync(dirname(path),{recursive:true});
  const db=new DatabaseSync(path);
  db.exec(`PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS config (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS plays (
      submission TEXT PRIMARY KEY, question TEXT NOT NULL, idea TEXT NOT NULL, verdict TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS by_question_idea ON plays(question,idea);`);
  db.prepare("INSERT OR IGNORE INTO config VALUES ('salt',?)").run(randomBytes(32).toString("hex"));
  secret=String(db.prepare("SELECT value FROM config WHERE key='salt'").get()?.value);
  database=db;
  return db;
}

function digest(question:string,idea:string) {
  return createHmac("sha256",secret).update(question+"\0"+idea).digest("hex");
}
function ideaKey(question:string,answer:string) {
  return digest(question,frequencyKey(question,answer));
}
export function sample(question:string,answer:string) {
  const db=open();
  const idea=ideaKey(question,answer);
  const row=db.prepare("SELECT count(*) AS total, count(CASE WHEN idea=? THEN 1 END) AS matches FROM plays WHERE question=?").get(idea,question)!;
  return {total:Number(row.total),matches:Number(row.matches)};
}
export function acceptedPlay(id:string,question:string,answer:string):Verdict|undefined {
  const db=open();
  const row=db.prepare("SELECT question,idea,verdict FROM plays WHERE submission=?").get(id);
  if(!row)return;
  const {keyVersion,...verdict}=JSON.parse(String(row.verdict));
  if(!validVerdict(verdict))throw Error("Invalid saved verdict");
  const keys=[frequencyKey(question,answer)];
  if(keyVersion===undefined)keys.push(...oldFrequencyKeys(question,answer));
  if(row.question!==question || !keys.some(key=>row.idea===digest(question,key)))throw Error("Conflicting submission");
  return verdict;
}
export function recordPlay(id:string,question:string,answer:string,verdict:Verdict) {
  const db=open();
  db.prepare("INSERT OR IGNORE INTO plays VALUES (?,?,?,?)").run(id,question,ideaKey(question,answer),JSON.stringify({...verdict,keyVersion:2}));
  return acceptedPlay(id,question,answer)!;
}
