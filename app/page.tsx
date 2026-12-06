import Booth from "./booth";
import {shuffle} from "../lib/questions";
export const dynamic = "force-dynamic";
export default function Page() { return <Booth initialDeck={shuffle()}/>; }
