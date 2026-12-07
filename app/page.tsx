import Booth from "./booth";
import {archivedQuestions,questions} from "../lib/questions";
import {shuffle} from "../lib/deck";
export const dynamic = "force-dynamic";
export default function Page() { return <Booth initialDeck={shuffle(questions)} archivedQuestions={archivedQuestions}/>; }
