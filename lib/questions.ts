import "server-only";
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

const retiredHardware = new Set(["hw-small-enough", "hw-open-it", "hw-sort", "hw-pack"]);
const engineering = [...mechanics, ...electronics, ...workshop, ...fieldEngineering,
  ...hardware.filter(p => !retiredHardware.has(p.id))];
const eventIds = new Set(["field-replay", "field-clock", "field-map", "field-save-seconds",
  "team-achievement", "team-people", "team-display", "team-souvenir"]);
const matchDay = [...field, ...team];
const easy = [...season, ...matchDay.filter(p => p.category === "BIOBUZZ" || eventIds.has(p.id))];
const archived = [...matchDay.filter(p => !easy.includes(p)), ...hardware.filter(p => retiredHardware.has(p.id))];
const question = (p: Prompt): Question => [p.id, p.category, p.prompt];

export const questionDecks = {easy: easy.map(question), hard: engineering.map(question)};
export const archivedQuestions = [...legacyQuestions, ...archived.map(question)];
// Judges and active booth races may still receive a question from a previous release.
export const prompts = new Map([...engineering, ...easy, ...archived].map(p => [p.id, p]));
export const questionById = new Map([...questionDecks.easy, ...questionDecks.hard, ...archivedQuestions].map(q => [q[0], q]));
