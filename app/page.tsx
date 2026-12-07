import Booth from "./booth";
import {questions} from "../lib/questions";
import {shuffle} from "../lib/deck";
export const dynamic = "force-dynamic";
export default function Page() { return <Booth initialDeck={shuffle(questions)}/>; }
