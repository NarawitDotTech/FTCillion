import "server-only";
import {field} from "./bank/field";
import {hardware} from "./bank/hardware";
import {team} from "./bank/team";
import {legacyQuestions, type Question} from "./deck";

export const prompts = new Map([...hardware, ...field, ...team].map(prompt => [prompt.id, prompt]));
export const questions: Question[] = Array.from(prompts.values(), p => [p.id, p.category, p.prompt]);
export const questionById = new Map([...legacyQuestions, ...questions].map(q => [q[0], q]));
