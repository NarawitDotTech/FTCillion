import type {Prompt} from "./types";

export const engineeringCategories: Prompt[] = [
  {
    id:"tech-mechanism", category:"Mechanisms", prompt:"Name a mechanism.",
    hint:"Think of any set of parts that moves or transfers a force.",
    answers:[
      ["Common","A lift is a familiar mechanism for moving a robot part upward.","lift","linear lift"],
      ["Common","An intake is a mechanism many teams build early in a season.","intake"],
      ["Rare","A four-bar linkage guides a part through a repeatable path.","four bar","four-bar linkage"],
      ["Deep Cut","A Geneva drive turns continuous rotation into intermittent steps.","Geneva drive","Geneva mechanism"],
    ],
  },
  {
    id:"tech-machine", category:"Fabrication", prompt:"Name a workshop machine.",
    hint:"Picture any machine a team could use to make or repair a part.",
    answers:[
      ["Common","A 3D printer is a familiar machine for making custom robot parts.","3D printer","three dimensional printer"],
      ["Uncommon","A drill press holds the drill steady as it cuts.","drill press","pillar drill"],
      ["Rare","A lathe turns the workpiece so a tool can shape it.","lathe","metal lathe"],
      ["Deep Cut","A vacuum former draws a heated sheet around a mold.","vacuum former","vacuum forming machine"],
    ],
  },
  {
    id:"tech-material", category:"Materials", prompt:"Name a building material.",
    hint:"Anything you could make a robot part or prototype from can fit.",
    answers:[
      ["Common","Aluminum is a familiar choice for a robot frame.","aluminum","aluminium"],
      ["Common","Cardboard is readily available for an early prototype.","cardboard"],
      ["Rare","Polycarbonate can make a tough plate that builders can see through.","polycarbonate","Lexan"],
      ["Deep Cut","Acetal is a low-friction plastic that can be machined into guides.","acetal","Delrin","POM"],
    ],
  },
  {
    id:"tech-test", category:"Testing", prompt:"Name an engineering test.",
    hint:"Think of something a builder or programmer could try to see how a design behaves.",
    answers:[
      ["Common","A drive test quickly shows whether the robot can move as intended.","drive test","driving test"],
      ["Uncommon","A load test shows how a mechanism behaves under weight.","load test"],
      ["Rare","A unit test checks one small piece of a program on its own.","unit test"],
      ["Deep Cut","A fatigue test repeats a load to find failures that one cycle can hide.","fatigue test","fatigue testing"],
    ],
  },
  {
    id:"tech-code", category:"Programming", prompt:"Name a programming concept.",
    hint:"Think of a building block or idea you could use when writing code.",
    answers:[
      ["Common","A loop is an early concept for repeating instructions.","loop","for loop","while loop"],
      ["Common","Variables give programs a place to keep values.","variable","variables"],
      ["Uncommon","A function lets a programmer name and reuse a piece of behavior.","function","method"],
      ["Deep Cut","A state machine organizes behavior around explicit states and transitions.","state machine","finite state machine"],
    ],
  },
  {
    id:"tech-fault", category:"Diagnostics", prompt:"Name a robot failure.",
    hint:"Think of anything that could go wrong with hardware, code, or control.",
    answers:[
      ["Common","A dead battery is a familiar reason for a robot to stop.","dead battery","flat battery"],
      ["Uncommon","A loose wire can interrupt power or a signal during a match.","loose wire","loose cable"],
      ["Rare","A stripped gear can spin without driving the mechanism.","stripped gear","stripped gears"],
      ["Deep Cut","A slipping shaft collar can gradually move a mechanism out of alignment.","slipping shaft collar","loose shaft collar"],
    ],
  },
];
