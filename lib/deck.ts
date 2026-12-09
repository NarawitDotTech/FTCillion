export type Question = readonly [id: string, category: string, prompt: string];

export type Difficulty = "easy" | "hard";
export type QuestionDecks = Record<Difficulty, Question[]>;
export const difficultyNames = {easy: "Easy", hard: "Hard"} as const;

// Existing team saves can finish their current prompt after a bank update.
export const legacyQuestions: Question[] = [
  ["pit-kit", "Pit repairs", "Name something in an FTC pit."],
  ["robot-part", "Robot design", "Name a robot part."],
  ["team-job", "Teamwork", "Name a job on an FTC team."],
  ["robot-action", "Programming", "Name something a robot can do."],
  ["driver-gear", "Driving", "Name something a driver uses."],
  ["scout-note", "Scouting", "Name something a scout writes down."],
  ["match-plan", "Strategy", "Name a match strategy."],
  ["spare", "Pit repairs", "Name something teams bring a spare of."],
  ["moving-part", "Robot design", "Name something that spins on a robot."],
  ["team-tradition", "Teamwork", "Name a team tradition."],
  ["sensor", "Programming", "Name something a robot can sense."],
  ["driver-call", "Driving", "Name something you hear during a match."],
  ["team-signature", "Scouting", "Name something that makes a team easy to spot."],
  ["partner-talk", "Strategy", "Name something partners discuss before a match."],
  ["tool", "Pit repairs", "Name a tool in a team toolbox."],
  ["build-material", "Robot design", "Name something robots are made of."],
  ["team-keepsake", "Teamwork", "Name something teams trade at events."],
  ["robot-data", "Programming", "Name something a robot can count."],
  ["driver-practice", "Driving", "Name something a driver practices."],
  ["scout-question", "Scouting", "Name something you want to know about another robot."],
  ["time-saver", "Strategy", "Name something that saves time in a match."],
  ["repair-supply", "Pit repairs", "Name something that holds a robot together."],
  ["robot-shape", "Robot design", "Name a shape you see on a robot."],
  ["team-celebration", "Teamwork", "Name something an FTC team celebrates."],
  ["biobuzz-field", "BIOBUZZ", "Name something on the BIOBUZZ field."],
  ["biobuzz-scout", "BIOBUZZ", "Name something to watch during a BIOBUZZ match."],
  ["biobuzz-handle", "BIOBUZZ", "Name a way to handle POLLEN on a robot."],
];

export function shuffle(questions: readonly Question[], firstToAvoid?: string): Question[] {
  const deck = [...questions];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (deck[0][0] === firstToAvoid) [deck[0], deck[1]] = [deck[1], deck[0]];
  return deck;
}
