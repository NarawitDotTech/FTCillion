import type {Prompt, RatedIdea, ScoredTier} from "./types";

// Official names and season years: https://ftc-resources.firstinspires.org/ftc/archive
const seasonNames: [string, number, ScoredTier, ...string[]][] = [
  ["BIOBUZZ", 2026, "Common", "bio buzz"],
  ["DECODE", 2025, "Common"],
  ["INTO THE DEEP", 2024, "Uncommon"],
  ["CENTERSTAGE", 2023, "Uncommon", "center stage"],
  ["POWERPLAY", 2022, "Rare", "power play"],
  ["FREIGHT FRENZY", 2021, "Rare"],
  ["ULTIMATE GOAL", 2020, "Rare"],
  ["SKYSTONE", 2019, "Deep Cut", "sky stone"],
  ["ROVER RUCKUS", 2018, "Deep Cut"],
  ["RELIC RECOVERY", 2017, "Deep Cut"],
  ["VELOCITY VORTEX", 2016, "Deep Cut"],
  ["RES-Q", 2015, "Deep Cut", "resq"],
  ["CASCADE EFFECT", 2014, "Deep Cut"],
  ["BLOCK PARTY!", 2013, "Deep Cut"],
  ["RING IT UP!", 2012, "Deep Cut"],
  ["BOWLED OVER!", 2011, "Deep Cut"],
  ["GET OVER IT!", 2010, "Deep Cut"],
  ["HOT SHOT!", 2009, "Deep Cut"],
  ["FACE OFF!", 2008, "Deep Cut"],
  ["QUAD QUANDARY", 2007, "Deep Cut"],
  ["HANGIN'-A-ROUND", 2006, "Deep Cut", "hangin around"],
  ["HALF-PIPE HUSTLE", 2005, "Deep Cut", "halfpipe hustle"],
];

export const competition: Prompt[] = [
  {
    id:"ftc-season", category:"FTC seasons", prompt:"Name an FTC season.",
    hint:"Any current or past FTC game name or season year counts.",
    answers:seasonNames.map(([name,year,tier,...aliases]):RatedIdea=>{
      const span=year+"–"+(year+1);
      const why=tier==="Common"?"a recent game many teams know":tier==="Uncommon"?"a familiar pick from a few seasons back":tier==="Rare"?"a game that returning teams may remember":"a name from the FTC archives that fewer teams would recall";
      return [tier,`${name.replace(/!$/, "")} was the ${span} challenge, ${why}.`,name,...aliases,String(year),span,year+"-"+String(year+1).slice(-2)];
    }),
  },
  {
    id:"ftc-award", category:"Awards", prompt:"Name an FTC award.",
    hint:"Think of something announced at an FTC awards ceremony.",
    answers:[
      ["Common","Inspire is the all-around award that many teams set their sights on.","Inspire","Inspire Award"],
      ["Uncommon","Think recognizes the engineering work a team documents in its portfolio.","Think","Think Award"],
      ["Uncommon","Design is a familiar award for the way a robot is designed.","Design","Design Award"],
      ["Rare","Control recognizes how a team uses control systems on its robot.","Control","Control Award"],
      ["Rare","Innovate recognizes a creative robot design or solution.","Innovate","Innovate Award"],
      ["Rare","Reach recognizes a team’s work bringing new people into FIRST.","Reach","Reach Award"],
      ["Rare","Connect recognizes a team’s connections with its STEM community.","Connect","Connect Award"],
      ["Deep Cut","Sustain recognizes the work that helps a team continue from season to season.","Sustain","Sustain Award"],
      ["Deep Cut","Judges’ Choice lets a panel recognize a contribution that stands out in its own way.","Judges' Choice","Judge's Choice Award","Judges Choice Award"],
    ],
  },
  {
    id:"ftc-piece", category:"Game pieces", prompt:"Name an FTC game piece.",
    hint:"Pieces from any season count, including ones your team kept for practice.",
    answers:[
      ["Common","Pollen is a yellow game piece in BIOBUZZ.","pollen","pollen ball"],
      ["Uncommon","Nectar is the BIOBUZZ piece that carries an alliance color.","nectar"],
      ["Uncommon","An artifact is a scoring piece from DECODE.","artifact","artifacts"],
      ["Rare","Pixels were the pieces teams placed in CENTERSTAGE.","pixel","pixels"],
      ["Rare","Cones were stacked and scored in POWERPLAY.","cone","cones"],
      ["Deep Cut","A glyph was a block teams arranged during RELIC RECOVERY.","glyph","glyphs"],
    ],
  },
  {
    id:"ftc-target", category:"Game field", prompt:"Name an FTC scoring target.",
    hint:"Picture any place a team tried to score in any season.",
    answers:[
      ["Common","The hive is a large, recognizable target in BIOBUZZ.","hive"],
      ["Common","Flowers hold game pieces in BIOBUZZ.","flower","flowers"],
      ["Rare","The backdrop was the target for pixels in CENTERSTAGE.","backdrop"],
      ["Deep Cut","The shipping hub held freight during FREIGHT FRENZY.","shipping hub","alliance shipping hub"],
    ],
  },
  {
    id:"ftc-job", category:"Teamwork", prompt:"Name a job on an FTC team.",
    hint:"Think about who helps at practice, in the pits, or beside the field.",
    answers:[
      ["Common","Driver is visible throughout a match and often comes to mind first.","driver","robot driver"],
      ["Common","Programmers write the code that runs the robot.","programmer","coder"],
      ["Uncommon","Scouts watch other teams and record what their robots do.","scout","scouter"],
      ["Rare","A team photographer documents matches and the work between them.","photographer","team photographer"],
    ],
  },
  {
    id:"ftc-pit-item", category:"Pits", prompt:"Name something in an FTC pit.",
    hint:"Picture a team’s space at a tournament and name anything you might find there.",
    answers:[
      ["Common","The robot is usually the first thing a visitor looks for.","robot"],
      ["Common","Teams keep tools handy for adjustments between matches.","toolbox","tool box","tools"],
      ["Uncommon","Spare batteries are often waiting in the pit for the next match.","spare battery","battery","batteries"],
      ["Deep Cut","A small inspection mirror lets builders see behind parts without taking them off.","inspection mirror","dental mirror"],
    ],
  },
  {
    id:"ftc-strategy", category:"Strategy", prompt:"Name a match strategy.",
    hint:"Name any plan a robot, driver, or alliance could use in a match.",
    answers:[
      ["Common","Playing defense is a familiar way to help an alliance.","defense","defence","play defense"],
      ["Uncommon","Dividing the field gives both partners room to operate.","split the field","divide the field"],
      ["Rare","Saving an easier target for the end gives the team a backup when time is short.","save an easy target for last"],
    ],
  },
  {
    id:"ftc-tradition", category:"Teamwork", prompt:"Name a team tradition.",
    hint:"Think of something a team does together year after year or match after match.",
    answers:[
      ["Common","A team chant is an easy tradition to recognize from the stands.","chant","team cheer","team chant"],
      ["Uncommon","A group photo gives each season a familiar closing ritual.","team photo","group photo"],
      ["Rare","Passing down a mascot ties a new drive team to earlier teammates.","pass down a mascot","mascot handoff"],
    ],
  },
  {
    id:"ftc-sound", category:"Events", prompt:"Name a competition sound.",
    hint:"Imagine listening in the pits, at the field, or in the stands.",
    answers:[
      ["Common","Cheering is one of the first sounds people notice at a tournament.","cheering","cheers","crowd"],
      ["Common","The buzzer marks a moment many spectators listen for.","buzzer","match buzzer"],
      ["Rare","The rattle of a robot cart calls to mind the trip from the pit to the field.","cart rattle","rattling cart"],
    ],
  },
  {
    id:"ftc-location", category:"Events", prompt:"Name a place at an FTC event.",
    hint:"Where could you meet a teammate during the day?",
    answers:[
      ["Common","The pit is a familiar meeting point between matches.","pit","pits","team pit"],
      ["Common","The competition field is the main destination for each match.","field","playing field","competition field"],
      ["Uncommon","The practice field gives teams another place to work on the robot.","practice field"],
      ["Rare","The queue is a short but important stop on the way to a match.","queue","queueing area","queuing area"],
    ],
  },
  {
    id:"ftc-practice", category:"Practice", prompt:"Name a practice activity.",
    hint:"Anything an FTC team might rehearse together can fit.",
    answers:[
      ["Common","Driving practice is a familiar part of preparing for an event.","driving","drive practice"],
      ["Uncommon","A mock match lets the whole team rehearse under a clock.","mock match","practice match"],
      ["Rare","A mock judging interview helps teammates explain their work out loud.","mock interview","judging practice"],
    ],
  },
  {
    id:"ftc-field-item", category:"Game field", prompt:"Name something on an FTC field.",
    hint:"Picture any FTC season and name an object, surface, or marking.",
    answers:[
      ["Common","A robot is the first thing many spectators spot on the field.","robot","robots"],
      ["Common","Tiles form the surface teams drive on.","tile","foam tiles","field tiles"],
      ["Uncommon","Tape marks positions that drivers use to line up.","tape","tape line","field tape"],
      ["Deep Cut","An AprilTag gives a robot a visual reference that spectators can easily overlook.","AprilTag","April tag"],
    ],
  },
];
