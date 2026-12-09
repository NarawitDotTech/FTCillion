import type {Prompt} from "./types";

export const fieldEngineering: Prompt[] = [
  {
    id: "eng-driver-aid", category: "Driver controls", prompt: "Name a feature that helps a driver.",
    hint: "Picture a feature on the controller, on the robot, or in its code.",
    answers: [
      ["Common", "Slow mode gives the driver smaller movements for lining up.", "slow mode", "precision mode"],
      ["Rare", "An arm preset gets the mechanism to a known height with one button.", "arm presets", "preset heights", "arm preset"],
      ["Deep Cut", "A rumble cue gives the driver feedback while their eyes stay on the field.", "rumble", "haptic feedback", "controller vibration"],
      ["Schooler", "Driving with the intake as the front lets the same stick motion follow the tool after the robot turns.", "intake relative driving", "drive relative to the intake"],
    ],
  },
  {
    id: "eng-start-reference", category: "Autonomous", prompt: "Name a way to line up at the start.",
    hint: "Think about what a driver can see, feel, or measure before the robot moves.",
    answers: [
      ["Common", "The edge of a tile gives the driver a visible line to follow.", "tile edge", "tile seam", "field tile seam"],
      ["Uncommon", "A field wall gives the chassis a straight starting reference.", "field wall", "against a wall", "wall"],
      ["Deep Cut", "A pointer on the frame can line up with a landmark even when the wheels hide the tile seam.", "alignment pointer", "chassis pointer"],
      ["Schooler", "Two separated sight marks make a small starting angle error easier to spot.", "two sight marks", "two alignment marks"],
    ],
  },
  {
    id: "eng-scout-mechanism", category: "Scouting", prompt: "Name a mechanism worth scouting.",
    hint: "Picture a moving assembly you could watch on another robot.",
    answers: [
      ["Common", "An intake is easy to scout because a pickup shows how it handles a game piece.", "intake", "roller intake"],
      ["Common", "A lift is easy to spot when a robot reaches for a scoring target.", "lift", "elevator"],
      ["Deep Cut", "An indexer is a smaller mechanism that spaces pieces before the next action.", "indexer", "indexing mechanism"],
      ["Schooler", "A floating mount can quietly keep an intake against the floor as the chassis pitches.", "floating intake mount", "floating intake suspension"],
    ],
  },
  {
    id: "eng-avoid-jam", category: "Game pieces", prompt: "Name a way to clear a jam.",
    hint: "Picture a piece stuck halfway through a robot and think of a way to free it.",
    answers: [
      ["Common", "Reversing the intake backs a stuck piece out along its entry path.", "reverse the intake", "reverse", "run it backwards"],
      ["Uncommon", "Opening a gate gives a trapped piece a second way out.", "open a gate", "release gate"],
      ["Deep Cut", "A short pulse can move a stuck piece without running the mechanism through a full cycle.", "pulse the motor", "jog the motor", "jog the intake"],
      ["Schooler", "Reversing one roller can twist a wedged piece out of the angle that trapped it.", "reverse one roller", "reverse only one roller"],
    ],
  },
  {
    id: "eng-catch", category: "Game pieces", prompt: "Name a way to catch a falling game piece.",
    hint: "Think of a shape or material that could guide, slow, or hold a falling object.",
    answers: [
      ["Common", "A bucket is an obvious receiver for a piece that drops from above.", "bucket", "bin"],
      ["Uncommon", "A funnel guides an off-center drop toward a smaller opening.", "funnel"],
      ["Deep Cut", "A fabric sling sags around a falling piece and slows it over a longer distance.", "fabric sling", "cloth hammock"],
      ["Deep Cut", "Flexible fingers can bend on the way in and then keep the piece from bouncing back out.", "one way fingers", "flexible retaining fingers"],
    ],
  },
  {
    id: "eng-motion-handoff", category: "Game pieces", prompt: "Name a way to move a piece between two mechanisms.",
    hint: "Think of how a piece could get from the intake to the next part of a robot.",
    answers: [
      ["Common", "A chute lets a piece slide from one assembly to the next.", "chute", "slide", "gravity chute"],
      ["Uncommon", "A belt conveyor carries a piece across a gap between mechanisms.", "conveyor belt", "belt conveyor", "conveyor"],
      ["Rare", "A swinging bucket can tip its contents into the next mechanism at the top of its travel.", "tipping bucket", "swing bucket"],
      ["Schooler", "Overlapping the two sets of rollers lets the second mechanism grip the piece before the first lets go.", "overlapping rollers", "overlap the roller grips"],
    ],
  },
  {
    id: "eng-access", category: "Pit engineering", prompt: "Name a feature that makes a robot easier to repair.",
    hint: "Imagine reaching a broken part with a tool between matches.",
    answers: [
      ["Common", "Labels make the right cable easier to find during a repair.", "labels", "label wires", "wire labels"],
      ["Uncommon", "An access panel lets a builder reach parts behind a cover.", "access panel", "removable panel"],
      ["Schooler", "A captive nut lets a builder undo a screw even when a wrench cannot reach the far side.", "captive nut", "captive nuts"],
      ["Schooler", "Using one screw head size cuts down on tool changes during a rushed swap.", "one hex key for everything", "standardize screw heads"],
    ],
  },
  {
    id: "eng-line-of-sight", category: "Vision", prompt: "Name something that can spoil a robot camera's view.",
    hint: "Think about the light, the lens, and the space in front of the camera.",
    answers: [
      ["Common", "A robot arm can block the lens as it swings into the camera's path.", "robot arm", "arm in the way"],
      ["Uncommon", "Glare can wash out the feature the robot is trying to see.", "glare", "reflections"],
      ["Rare", "Motion blur smears the edges a vision program might be looking for.", "motion blur"],
      ["Deep Cut", "A loose camera mount can shift the image even when the chassis follows its intended path.", "loose camera mount", "camera bracket vibration"],
    ],
  },
  {
    id: "eng-test-double", category: "Testing", prompt: "Name a substitute for a game piece.",
    hint: "Think of a substitute that shares some useful property with the real piece.",
    answers: [
      ["Common", "A practice ball is an easy substitute when testing a ball-handling mechanism.", "ball", "practice ball"],
      ["Uncommon", "A foam block is easy to shape for an early pickup test.", "foam block", "foam cube"],
      ["Rare", "A beanbag lets a team try a soft piece that settles into its holder.", "beanbag", "bean bag"],
      ["Schooler", "A weighted dummy can reproduce the load on a lift even before the team has the real piece.", "weighted dummy", "weight matched dummy"],
    ],
  },
  {
    id: "eng-braking", category: "Driving", prompt: "Name something that affects stopping distance.",
    hint: "Imagine giving the stop command twice and changing one thing between runs.",
    answers: [
      ["Common", "A faster robot generally needs more distance to come to a stop.", "speed", "initial speed"],
      ["Uncommon", "Wheel grip limits how much braking force the floor can provide.", "traction", "wheel grip"],
      ["Rare", "Brake or coast mode changes what happens at the motor when the driver releases the stick.", "brake mode", "coast mode", "zero power behavior"],
      ["Schooler", "Command delay adds travel before the robot even begins to slow down.", "control latency", "command delay", "input lag"],
    ],
  },
  {
    id: "eng-energy", category: "Energy", prompt: "Name something that stores energy.",
    hint: "Think of an object you can charge, wind up, stretch, or lift.",
    answers: [
      ["Common", "A battery stores chemical energy for the robot's electrical loads.", "battery", "battery pack"],
      ["Uncommon", "A spring stores energy as it is stretched or compressed.", "spring", "coil spring"],
      ["Rare", "A spinning flywheel stores energy in its rotation.", "flywheel"],
      ["Deep Cut", "A raised counterweight stores energy that it can return as it descends.", "raised counterweight", "lifted counterweight"],
    ],
  },
  {
    id: "eng-transport", category: "Pit engineering", prompt: "Name a feature for a robot cart.",
    hint: "Imagine moving a robot across the venue and parking the cart beside the pit.",
    answers: [
      ["Common", "Wheels let a team move a heavy robot across the venue.", "wheels", "casters", "castors"],
      ["Uncommon", "A parking brake keeps the cart still when a team loads the robot.", "brake", "locking casters", "parking brake"],
      ["Rare", "A shelf for the driver station gives the controls a dedicated place on the trip.", "driver station shelf", "controller shelf"],
      ["Schooler", "A raised cradle can leave the drive wheels hanging free for a quick drivetrain check on the cart.", "wheels off the ground cradle", "cradle that lifts the drive wheels"],
    ],
  },
  {
    id: "eng-calibration", category: "Calibration", prompt: "Name something on a robot you might calibrate.",
    hint: "Think of a reading or movement you would compare with a known reference.",
    answers: [
      ["Common", "A gyro is a familiar sensor to check against a known orientation.", "gyro", "gyroscope", "imu"],
      ["Uncommon", "Calibrating wheel travel connects encoder counts to distance on the floor.", "wheel travel", "encoder distance", "distance per tick"],
      ["Rare", "A claw endpoint can be set so the claw closes without driving hard against its stop.", "claw endpoint", "servo endpoints"],
      ["Deep Cut", "Measuring a camera's mounting angle helps turn an image observation into a position on the field.", "camera mount angle", "camera extrinsics"],
    ],
  },
  {
    id: "eng-connection", category: "Team engineering", prompt: "Name an engineering drawing a teammate could use.",
    hint: "Picture a drawing that helps someone build, connect, or fit a part.",
    answers: [
      ["Common", "A wiring diagram shows a teammate how the electrical parts connect.", "wiring diagram", "wiring schematic"],
      ["Uncommon", "An assembly drawing shows how separate pieces fit into a mechanism.", "assembly drawing", "exploded view"],
      ["Rare", "A hole layout gives a teammate the locations to drill in a plate.", "hole layout", "drill template"],
      ["Deep Cut", "A swept-path sketch lets a teammate check what space an arm needs through its entire motion.", "swept path sketch", "motion envelope drawing"],
    ],
  },
  {
    id: "eng-workspace", category: "Robot strategy", prompt: "Name something that limits a robot's reach.",
    hint: "Imagine a robot reaching toward a target and think of one thing that can stop it short.",
    answers: [
      ["Common", "Arm length sets an obvious bound on how far its tip can reach.", "arm length", "short arm"],
      ["Uncommon", "A joint stop limits the angles a robot can use to reach a target.", "joint stop", "joint limits"],
      ["Rare", "A cable with too little slack can limit travel before the mechanism reaches its stop.", "cable length", "wire slack"],
      ["Schooler", "A tipping limit can make a reachable position unusable once the robot carries a load.", "tipping limit", "tipping with a load"],
    ],
  },
  {
    id: "eng-repeat-trial", category: "Testing", prompt: "Name something to keep the same in a driving test.",
    hint: "Picture comparing two designs and think of a condition both should face.",
    answers: [
      ["Common", "Using the same route gives each robot the same turns and distances.", "route", "same course", "same route"],
      ["Uncommon", "The same driver reduces differences caused by how each person uses the sticks.", "driver", "same driver"],
      ["Rare", "Matching battery charge makes a change in available power less likely to distort the comparison.", "battery charge", "starting voltage"],
      ["Schooler", "Matching tire wear keeps a grip difference from masquerading as an improvement to the design.", "tire wear", "same tire wear"],
    ],
  },
];
