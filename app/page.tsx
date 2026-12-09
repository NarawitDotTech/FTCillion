import Booth from "./booth";
import {archivedQuestions,questionDecks} from "../lib/questions";
import {shuffle} from "../lib/deck";
export const dynamic = "force-dynamic";
export default function Page() { return <Booth decks={{easy:shuffle(questionDecks.easy),hard:shuffle(questionDecks.hard)}} archivedQuestions={archivedQuestions}/>; }
