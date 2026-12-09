import type {Prompt} from "./types";

export const field: Prompt[] = [
  {
    id: "field-turn", category: "Driving", prompt: "Name a way to turn a robot.",
    hint: "Think about what could steer it, from the driver's hands down to the floor.",
    answers: [
      ["Common", "Pushing a stick sideways is the first steering motion many drivers learn.", "push the joystick sideways", "move the stick sideways", "turn the joystick"],
      ["Uncommon", "Running the left and right wheels at different speeds makes a robot curve.", "drive one side faster", "different wheel speeds", "tank turn"],
      ["Rare", "Holding one side still turns that wheel into the center of a tight pivot.", "pivot on one wheel", "stop one side"],
      ["Deep Cut", "A quick tap on a heading button can line the robot up with a practiced direction.", "snap turn button", "snap to heading", "heading preset"],
      ["Robotics Geeks", "A swerve drive can aim each wheel around a chosen corner and rotate about that point.", "swerve around one corner", "set a corner as the center of rotation"],
    ],
  },
  {
    id: "field-view", category: "Driving", prompt: "Name something that can block a driver's view.",
    hint: "Picture the space between the driver's eyes and the far corner of the field.",
    answers: [
      ["Common", "Another robot can drive straight between the driver and the thing they need to see.", "another robot", "other robots", "a tall robot"],
      ["Uncommon", "A field structure can hide an entire patch of floor from one station.", "field structure", "field element", "scoring structure"],
      ["Rare", "A reflection in the clear field wall can cover up the outline of a game piece.", "glare", "reflection on the field wall", "wall glare"],
      ["Deep Cut", "A raised lift can hide the robot's own intake exactly when the driver needs to line it up.", "our own lift", "raised slide", "our robot's arm"],
      ["Schooler", "From a low viewing angle the near wall can hide a piece that looks easy to see from the stands.", "the wall hides low pieces", "near wall hides the floor"],
    ],
  },
  {
    id: "field-slow", category: "Driving", prompt: "Name a reason to slow down.",
    hint: "Imagine a driver easing off the stick during a match.",
    answers: [
      ["Common", "Many drivers slow down to avoid hitting another robot.", "avoid a collision", "avoid crashing", "another robot in the way"],
      ["Uncommon", "A slower approach gives a driver time to line up the next pickup.", "line up", "aim", "precise pickup"],
      ["Rare", "A loose piece can roll out of the robot during a hard stop.", "keep a game piece from falling out", "loose game piece"],
      ["Schooler", "Raising a lift moves the center of mass upward and makes quick turns riskier.", "lift is up", "high center of gravity", "avoid tipping with an extended lift"],
      ["Robotics Geeks", "Moving more slowly can reduce motion blur enough for a camera to read a field marker.", "reduce camera motion blur", "stop blurring the april tag", "reduce motion blur"],
    ],
  },
  {
    id: "field-landmark", category: "Driving", prompt: "Name a landmark a driver could aim for.",
    hint: "Imagine calling out a spot that both drivers can recognize.",
    answers: [
      ["Common", "The goal is an easy target for both drivers to recognize.", "goal", "scoring goal", "the goal"],
      ["Uncommon", "A corner gives the driver a clear reference where two walls meet.", "corner", "field corner", "corner of the field"],
      ["Rare", "A tape line makes a visible aiming point without adding anything to the field.", "tape line", "field tape", "tape mark"],
      ["Deep Cut", "A tile seam gives the driver a narrow reference that stays put between matches.", "tile seam", "floor seam", "line between tiles"],
      ["Schooler", "Lining up a post with a distant corner gives the driver a repeatable sight line.", "line up a post with the far corner", "align two field landmarks"],
    ],
  },
  {
    id: "field-practice-game", category: "Driving", prompt: "Name a game you could play at driving practice.",
    hint: "Think of a playground game, a race, or something your team could invent.",
    answers: [
      ["Common", "Racing the clock is a familiar way to practice driving a course.", "time trial", "race the clock", "timed race"],
      ["Uncommon", "Weaving between cones turns steering practice into a slalom.", "slalom", "cone slalom", "obstacle course"],
      ["Rare", "A robot relay gives teammates turns and rewards clean handoffs.", "relay", "relay race", "robot relay"],
      ["Deep Cut", "Robot bowling makes lining up a straight approach part of the game.", "bowling", "robot bowling"],
      ["Schooler", "Trying to stop on a line without sliding past it teaches how much room the robot needs to brake.", "braking distance contest", "stop on the line", "closest stop to a line"],
    ],
  },
  {
    id: "field-replay", category: "Scouting", prompt: "Name a moment worth replaying.",
    hint: "Picture a clip the team would want to watch a second time.",
    answers: [
      ["Common", "A scoring play is an obvious highlight to watch again.", "scoring", "scoring a point", "a robot scoring"],
      ["Uncommon", "The opening autonomous run shows what the robot can do from its starting spot.", "autonomous", "auto run", "the start"],
      ["Rare", "A missed pickup can reveal how the piece slipped away from the intake.", "missed pickup", "intake miss"],
      ["Schooler", "The moment two partners yield to each other can explain a long pause in the match.", "both robots yielding", "both partners waiting for each other"],
      ["Schooler", "Replaying a recovery shows whether a robot can keep going when its first plan fails.", "recovery after a miss", "recovering from a failed auto", "saving a failed pickup"],
    ],
  },
  {
    id: "field-scout-record", category: "Scouting", prompt: "Name a way to save a scouting observation.",
    hint: "Imagine wanting to find that detail again after five more matches.",
    answers: [
      ["Common", "Writing a note on paper is a familiar way to remember a match detail.", "paper", "notebook", "write it down", "clipboard"],
      ["Uncommon", "A spreadsheet keeps different teams' observations in the same columns.", "spreadsheet", "google sheets", "excel"],
      ["Rare", "Recording a voice memo lets a scout capture a detail while it is fresh.", "voice memo", "voice note", "audio recording"],
      ["Deep Cut", "A sketch of the robot's route preserves a detail that a score box misses.", "draw its route", "route sketch", "trace its path"],
      ["Schooler", "A timestamp beside the note lets another scout check the exact play that prompted it.", "timestamped video note", "timestamp the clip", "video timestamp"],
    ],
  },
  {
    id: "field-clock", category: "Scouting", prompt: "Name something you could time at a match.",
    hint: "Pick any two moments when you could start and stop a stopwatch.",
    answers: [
      ["Common", "Timing the whole match is the most visible job of the field clock.", "match length", "whole match", "the match"],
      ["Uncommon", "Cycle time tells a scout how long a robot takes to repeat a scoring trip.", "cycle time", "scoring cycle", "one cycle"],
      ["Rare", "Timing a turn gives a scout a view of how quickly a robot changes direction.", "turn time", "one turn", "a u-turn"],
      ["Schooler", "The wait for a clear lane can eat up seconds that look like slow driving from the stands.", "time waiting for traffic", "time blocked", "wait for a lane"],
      ["Schooler", "Timing the gap from a miss to the next attempt captures the cost of recovering from mistakes.", "recovery time after a miss", "time from a miss to a retry"],
    ],
  },
  {
    id: "field-source", category: "Scouting", prompt: "Name somewhere you could learn about another team.",
    hint: "Think about people, places, and records at or away from an event.",
    answers: [
      ["Common", "Visiting a team's pit gives scouts a chance to ask the builders directly.", "the pits", "their pit", "pit area", "pit"],
      ["Uncommon", "A team's website can collect robot photos and explanations in one place.", "team website", "their website", "website"],
      ["Rare", "An official event results page records which matches and awards a team earned.", "ftc events", "official event results", "first event results"],
      ["Deep Cut", "Watching the practice field can reveal routines a team has yet to try in competition.", "practice field", "practice area"],
      ["Schooler", "Asking a former alliance partner can reveal how the team communicates during a match.", "their last alliance partner", "former alliance partner", "ask a past partner"],
    ],
  },
  {
    id: "field-pair", category: "Scouting", prompt: "Name something two robots might have in common.",
    hint: "Look for anything shared by their builds, their habits, or their stories.",
    answers: [
      ["Common", "Wheels are one of the easiest shared parts to spot on two FTC robots.", "wheels", "both have wheels"],
      ["Uncommon", "Two robots can use the same kind of intake even when their frames look different.", "same intake", "roller intake", "intake design"],
      ["Rare", "Robots from different teams can approach the goal from the same side.", "same approach angle", "same scoring route"],
      ["Deep Cut", "Two teams may both reverse their rollers to clear a jam during a match.", "reverse to clear jams", "reverse the intake when jammed"],
      ["Schooler", "Two robots needing the same starting spot can make a promising alliance difficult to coordinate.", "same starting spot", "both need the same start position"],
    ],
  },
  {
    id: "field-decision", category: "Strategy", prompt: "Name a choice a drive team gets to make.",
    hint: "Think of something the team could do more than one way.",
    answers: [
      ["Common", "Choosing where to drive is a decision the team makes throughout the match.", "where to drive", "route", "which route to take"],
      ["Uncommon", "Picking an autonomous routine is one of the team's choices before the match starts.", "which auto to run", "autonomous routine", "choose auto"],
      ["Rare", "A team can decide how many misses to allow before switching tasks.", "when to give up on a pickup", "retry limit", "how many retries"],
      ["Deep Cut", "Choosing which direction to face after scoring can make the next pickup easier.", "exit heading", "which way to face after scoring"],
      ["Schooler", "Yielding to a loaded partner can turn a short wait into a quicker score for the alliance.", "yield to a loaded partner", "let the loaded robot through"],
    ],
  },
  {
    id: "field-backup", category: "Strategy", prompt: "Name a backup plan for match day.",
    hint: "Imagine that something goes differently from the plan your team practiced.",
    answers: [
      ["Common", "A charged spare battery is a familiar fallback when the first one runs low.", "spare battery", "backup battery", "extra battery"],
      ["Uncommon", "A substitute driver can take over when a teammate cannot play.", "backup driver", "substitute driver"],
      ["Rare", "A simpler autonomous routine can rescue a match when the ambitious path is unreliable.", "simple auto", "backup autonomous", "shorter auto"],
      ["Deep Cut", "A hand signal gives teammates a shared fallback when the field gets too loud for calls.", "hand signals", "backup hand signal"],
      ["Schooler", "A route that works from either starting side lets a partner keep a starting spot they depend on.", "mirrorable route", "mirrored auto for a partner", "route from either starting side"],
    ],
  },
  {
    id: "field-map", category: "Strategy", prompt: "Name something you'd draw on a field map.",
    hint: "Imagine explaining your plan with a marker and a blank field outline.",
    answers: [
      ["Common", "A line for the robot's route is an easy starting point for a field map.", "robot path", "route", "driving path"],
      ["Uncommon", "Marking the starting positions shows where both partners expect to begin.", "starting spots", "starting positions", "start position"],
      ["Rare", "Circling traffic jams helps drivers plan around busy areas.", "traffic jams", "bottlenecks", "busy lanes"],
      ["Schooler", "A driver's blind spot can explain why a clear-looking route is hard to follow in person.", "blind spot", "driver blind spots"],
      ["Robotics Geeks", "Drawing the space swept out by a turning robot shows whether its corners will clear a narrow gap.", "swept footprint", "robot's turning envelope", "footprint through a turn"],
    ],
  },
  {
    id: "field-route-change", category: "Strategy", prompt: "Name a reason to take a different route.",
    hint: "Imagine a familiar path suddenly becoming a poor choice.",
    answers: [
      ["Common", "A robot blocking the lane is one of the first reasons a driver would go around.", "blocked lane", "another robot in the way", "traffic"],
      ["Uncommon", "A game piece rolling away can move the next pickup off the planned path.", "the piece moved", "game piece rolled away"],
      ["Rare", "Being against the clock can make a shorter but less rewarding route attractive.", "running out of time", "short on time"],
      ["Deep Cut", "Avoiding a loose piece under the wheels can save a robot from losing its position estimate.", "loose piece under the wheels", "avoid driving over a game piece"],
      ["Schooler", "One extra turn can be worth taking if it gives both alliance robots room to keep moving.", "give our partner a clear lane", "detour so our partner can keep moving"],
    ],
  },
  {
    id: "field-save-seconds", category: "Strategy", prompt: "Name something you'd do before the match clock starts.",
    hint: "Think of what happens in the pit, in line, or at the field.",
    answers: [
      ["Common", "Checking the battery is a familiar pre-match habit.", "check the battery", "battery check", "check battery voltage"],
      ["Uncommon", "Picking a starting spot gives both teams a shared picture before play begins.", "pick a starting spot", "choose starting positions"],
      ["Rare", "Checking the gamepad mapping can prevent the driver from using the wrong controls.", "check controller mapping", "test the button layout"],
      ["Schooler", "Checking which way the robot thinks it faces can catch a heading error before autonomous begins.", "verify heading", "check the heading", "confirm starting heading"],
      ["Schooler", "Agreeing on a word for abandoning the plan lets both partners react to a problem at once.", "agree on an abort call", "pick a fallback code word"],
    ],
  },
  {
    id: "field-buzz-word", category: "BIOBUZZ", prompt: "Name something BIOBUZZ and a garden have in common.",
    hint: "Think of objects, colors, movements, and words that belong in both settings.",
    answers: [
      ["Common", "Pollen gives the yellow game pieces their name and occurs naturally in a garden.", "pollen", "pollen balls"],
      ["Common", "Flowers grow in gardens and give the field's flower structures their name.", "flowers", "flower"],
      ["Uncommon", "Nectar is something a flower produces and the name of a BIOBUZZ game piece.", "nectar"],
      ["Rare", "A hive belongs in the world of bees and also gives the tipping field structure its name.", "hive", "beehive"],
      ["Schooler", "Both a robot's collection trip and a bee's foraging trip can move pollen from one flower to another.", "carrying pollen between flowers", "moving pollen from flower to flower"],
    ],
  },
  {
    id: "field-buzz-change", category: "BIOBUZZ", prompt: "Name something that changes during BIOBUZZ.",
    hint: "Picture the field at the start, halfway through, and at the end.",
    answers: [
      ["Common", "The score changes when an alliance earns points.", "score", "the score"],
      ["Uncommon", "The hive changes its tilt as the robots load it.", "hive tilt", "the hive tips", "hive angle"],
      ["Deep Cut", "The amount of nectar available changes when an alliance tips its hive.", "available nectar", "unlocked nectar", "nectar supply"],
      ["Deep Cut", "Adding a new topmost nectar can switch which alliance owns a flower.", "flower ownership", "which team owns a flower"],
      ["Schooler", "The value of a route can change when the hive tips and scatters pieces near a new pickup spot.", "best route after a hive tip", "pickup route changes when the hive spills"],
    ],
  },
  {
    id: "field-buzz-trip", category: "BIOBUZZ", prompt: "Name a place a POLLEN ball might visit.",
    hint: "Follow a single yellow ball from field setup through the match.",
    answers: [
      ["Common", "A flower is one of the most recognizable places to find pollen on the BIOBUZZ field.", "flower", "a flower", "in a flower"],
      ["Uncommon", "Pollen launched into a hive can land in its upward-facing cell.", "hive", "hive cell", "upward-facing cell"],
      ["Rare", "Some pollen begins the match staged in an alliance garden.", "garden", "red garden", "blue garden"],
      ["Deep Cut", "The retrieval opening at the base of a flower is an easy-to-miss stop on a pollen ball's journey.", "retrieval opening", "bottom opening of a flower", "flower retrieval opening"],
      ["Robotics Geeks", "A pair of launcher wheels can briefly pinch a pollen ball at the contact patch as they accelerate it.", "flywheel contact patch", "pinch point between launcher wheels"],
    ],
  },
  {
    id: "field-buzz-rehearsal", category: "BIOBUZZ", prompt: "Name something you could use to practice BIOBUZZ.",
    hint: "Picture an everyday object, a practice prop, or a piece of equipment.",
    answers: [
      ["Common", "Using a pollen ball gives a team a game piece it can practice collecting.", "pollen", "pollen ball", "practice pollen"],
      ["Uncommon", "A bucket makes a simple target when a team wants to practice aiming.", "bucket", "pail", "bucket target"],
      ["Deep Cut", "A cardboard ring can stand in for a flower opening during placement practice.", "cardboard ring", "cardboard flower opening"],
      ["Deep Cut", "A low cardboard slot lets a team rehearse pulling pollen out from under a flower.", "mock retrieval slot", "cardboard retrieval opening"],
      ["Schooler", "A tilting tray lets drivers practice changing their pickup route after balls spill in different directions.", "tilting spill tray", "tip a tray to scatter balls"],
      ["1 in ftcliion", "Releasing balls from a cake tin balanced on a pencil turns kitchen scraps into a repeatable hive-spill drill.", "cake tin balanced on a pencil for hive spill practice", "balance a cake pan on a pencil to practice hive spills"],
    ],
  },
];
