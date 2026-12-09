import "server-only";
import {competition} from "./bank/competition";
import {engineeringCategories} from "./bank/engineering";
import {electronics} from "./bank/electronics";
import {field} from "./bank/field";
import {fieldEngineering} from "./bank/field-engineering";
import {hardware} from "./bank/hardware";
import {mechanics} from "./bank/mechanics";
import {season} from "./bank/season";
import {team} from "./bank/team";
import type {Prompt} from "./bank/types";
import {workshop} from "./bank/workshop";
import {legacyQuestions, type Question} from "./deck";

const retiredTechnical = new Set(["hw-small-enough", "hw-open-it", "hw-sort", "hw-pack",
  "eng-repeat-trial", "eng-workspace", "elec-loop-exit", "elec-noisy-reading", "elec-beam", "eng-motion-handoff"]);
const technical = [...mechanics, ...electronics, ...workshop, ...fieldEngineering, ...hardware];
const engineering = [...engineeringCategories, ...technical.filter(p => !retiredTechnical.has(p.id))];

const matchDay = [...season, ...field, ...team];
const eventIds = new Set(["buzz-landmarks", "buzz-do", "field-buzz-rehearsal", "team-create",
  "team-people", "team-display", "team-souvenir", "team-outreach"]);
const easy = [...competition, ...matchDay.filter(p => eventIds.has(p.id))];
const archived = [...matchDay.filter(p => !eventIds.has(p.id)), ...technical.filter(p => retiredTechnical.has(p.id))];
const question = (p: Prompt): Question => [p.id, p.category, p.prompt];

export const questionDecks = {easy: easy.map(question), hard: engineering.map(question)};
export const archivedQuestions = [...legacyQuestions, ...archived.map(question)];
// Judges and active booth races may still receive a question from a previous release.
export const prompts = new Map([...engineering, ...easy, ...archived].map(p => [p.id, p]));
export const questionById = new Map([...questionDecks.easy, ...questionDecks.hard, ...archivedQuestions].map(q => [q[0], q]));
