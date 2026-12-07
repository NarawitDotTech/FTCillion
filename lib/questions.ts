import "server-only";
import {electronics} from "./bank/electronics";
import {field} from "./bank/field";
import {fieldEngineering} from "./bank/field-engineering";
import {hardware} from "./bank/hardware";
import {mechanics} from "./bank/mechanics";
import {team} from "./bank/team";
import type {Prompt} from "./bank/types";
import {workshop} from "./bank/workshop";
import {legacyQuestions, type Question} from "./deck";

const retiredHardware = new Set(["hw-small-enough", "hw-open-it", "hw-sort", "hw-pack"]);
const rotation = [...mechanics, ...electronics, ...workshop, ...fieldEngineering,
  ...hardware.filter(p => !retiredHardware.has(p.id))];
const archived = [...field, ...team, ...hardware.filter(p => retiredHardware.has(p.id))];
const question = (p: Prompt): Question => [p.id, p.category, p.prompt];

export const questions = rotation.map(question);
export const archivedQuestions = [...legacyQuestions, ...archived.map(question)];
// Judges and active booth races may still receive a question from a previous release.
export const prompts = new Map([...rotation, ...archived].map(p => [p.id, p]));
export const questionById = new Map([...questions, ...archivedQuestions].map(q => [q[0], q]));
