import type {Prompt} from "./types";

// BIOBUZZ game overview and arena sections in the bundled FIRST competition manual.
export const season: Prompt[] = [
  {
    id: "buzz-pickup", category: "BIOBUZZ", prompt: "Name something a robot can pick up in BIOBUZZ.",
    hint: "Think of the pieces robots carry across the field.",
    answers: [
      ["Common", "Pollen is the yellow game piece teams collect throughout the match.", "pollen", "pollen ball", "yellow ball"],
      ["Uncommon", "Teams can also pick up nectar after their alliance unlocks it.", "nectar", "nectar ball", "red nectar", "blue nectar"],
    ],
  },
  {
    id: "buzz-landmarks", category: "BIOBUZZ", prompt: "Name a landmark on the BIOBUZZ field.",
    hint: "Picture a spot a driver could point out to their partner.",
    answers: [
      ["Common", "The hive is a natural landmark because teams aim their shots there.", "hive", "alliance hive"],
      ["Common", "Flowers are easy landmarks for a driver lining up to place a ball.", "flower", "flowers"],
      ["Rare", "The alliance garden gives drivers a starting reference for finding loose pieces.", "garden", "alliance garden"],
      ["Rare", "A field corner is a simple landmark even when the pieces around it move.", "corner", "field corner"],
    ],
  },
  {
    id: "buzz-do", category: "BIOBUZZ", prompt: "Name something you might see a robot do in BIOBUZZ.",
    hint: "Follow a robot from picking up a ball to letting it go.",
    answers: [
      ["Common", "Collecting pollen is one of the first actions spectators see.", "pick up pollen", "collect pollen", "intake pollen"],
      ["Common", "Shooting into the hive is a distinctive part of the game.", "shoot", "launch", "shoot into the hive"],
      ["Uncommon", "Placing nectar in a flower is another way a robot can help its alliance.", "place nectar", "place nectar in a flower"],
      ["Deep Cut", "Pulling a ball from a flower’s lower opening is easy to miss from the stands.", "retrieve pollen from a flower", "pull pollen from the bottom"],
    ],
  },
  {
    id: "buzz-hive-tip", category: "BIOBUZZ", prompt: "Name something you might notice when a hive tips.",
    hint: "Watch the hive, the game pieces, or the scoreboard.",
    answers: [
      ["Common", "The hive visibly tilts as the load changes its balance.", "tilt", "it tilts", "hive moves"],
      ["Uncommon", "A tip unlocks more nectar for the alliance to collect.", "more nectar", "nectar unlocks", "nectar"],
      ["Rare", "Someone watching the scoreboard can spot the alliance earning points for the tip.", "score goes up", "points", "score changes"],
    ],
  },
  {
    id: "buzz-color", category: "BIOBUZZ", prompt: "Name a color that helps you follow a BIOBUZZ match.",
    hint: "Think about identifying a team or spotting a game piece.",
    answers: [
      ["Common", "Red identifies one alliance and its nectar.", "red"],
      ["Common", "Blue identifies one alliance and its nectar.", "blue"],
      ["Uncommon", "Yellow makes pollen easy to recognize across the field.", "yellow", "pollen yellow"],
    ],
  },
  {
    id: "buzz-auto", category: "BIOBUZZ", prompt: "Name something a BIOBUZZ robot could do before the drivers take control.",
    hint: "Picture the opening seconds when the robot follows its program.",
    answers: [
      ["Common", "Driving along a programmed path is a familiar autonomous action.", "drive", "move", "follow a path"],
      ["Uncommon", "A robot can collect pollen during the autonomous period.", "collect pollen", "pick up pollen"],
      ["Deep Cut", "Lining up with a hive cell gives the next shot a better chance.", "aim at the hive", "line up a shot"],
    ],
  },
  {
    id: "buzz-commentary", category: "BIOBUZZ", prompt: "Name something a BIOBUZZ announcer might call out.",
    hint: "Think of a change on the field that a crowd would want to hear about.",
    answers: [
      ["Common", "Announcers call out the score to help the crowd follow the match.", "score", "the score", "points"],
      ["Uncommon", "A hive tip gives the announcer a visible scoring moment to describe.", "hive tip", "the hive tipped"],
      ["Deep Cut", "A change in flower ownership can alter the match right near the end.", "flower changes hands", "flower ownership"],
    ],
  },
  {
    id: "buzz-partners", category: "BIOBUZZ", prompt: "Name something you would tell your BIOBUZZ alliance partner.",
    hint: "Imagine sharing the field and deciding where each robot will go.",
    answers: [
      ["Common", "Sharing a starting position helps partners line up before the match.", "starting position", "where we start"],
      ["Rare", "Calling out a target flower helps partners spread their efforts.", "which flower", "target flower"],
      ["Deep Cut", "Explaining a pickup route gives both robots room to collect pieces.", "pickup route", "which path we take"],
    ],
  },
];
