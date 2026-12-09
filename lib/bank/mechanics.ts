import type {Prompt} from "./types";

export const mechanics: Prompt[] = [
  {
    id: "mech-motor", category: "Motors", prompt: "Name a motor.",
    hint: "A motor family, a model from your kit, or a kind of motor you know all count.",
    answers: [
      ["Common", "A DC motor is a natural first pick because teams use battery power to turn their wheels.", "DC motor", "direct current motor", "brushed DC motor", "brushed motor"],
      ["Common", "The Yellow Jacket is a familiar goBILDA motor family that teams often see in drivetrains.", "Yellow Jacket", "Yellow Jacket motor", "goBILDA Yellow Jacket", "goBILDA Yellow Jacket motor", "yellowjacket", "goBILDA 5203", "5201-0002-0026", "goBILDA 5201", "goBILDA 5202", "goBILDA 5204"],
      ["Common", "The HD Hex is a familiar REV motor that builders can pair with different gearboxes.", "HD Hex", "REV HD Hex", "REV HD Hex motor", "HD Hex motor", "REV-41-1291"],
      ["Uncommon", "The Core Hex is a compact REV motor with a right-angle output that builders may recognize from a kit.", "Core Hex", "REV Core Hex", "REV Core Hex motor", "Core Hex motor", "REV-41-1300"],
      ["Uncommon", "A servo is a familiar motor assembly that teams often think of when moving a claw.", "servo", "servo motor", "servomotor"],
      ["Rare", "A brushless motor is familiar from drones and other machines that use electronic commutation.", "brushless motor", "brushless DC motor", "BLDC", "BLDC motor"],
      ["Rare", "A stepper motor moves in commanded increments and may come to mind for teams that use 3D printers.", "stepper", "stepper motor", "stepping motor", "NEMA 17 stepper", "NEMA 17 stepper motor"],
      ["Rare", "NeveRest is a family of AndyMark motors that some builders remember from their team's parts shelf.", "NeveRest", "AndyMark NeveRest", "NeveRest motor", "AndyMark NeveRest motor", "am-3104", "am-3104b", "am-3104c"],
      ["Deep Cut", "The TorqueNADO is a specific TETRIX motor name that can be easy to miss outside teams using that kit.", "TorqueNADO", "TETRIX TorqueNADO", "TETRIX MAX TorqueNADO", "TorqueNADO motor", "W44260"],
      ["Deep Cut", "The Maverick is a Studica drive motor that some teams know by its part number.", "Studica Maverick", "Maverick motor", "75001"],
      ["Deep Cut", "The SWYFT Spike is a specific drive motor that fewer teams would name first.", "SWYFT Spike", "SWYFT Spike motor", "SR-MOTOR-DC-01"],
      ["Deep Cut", "The Stingray is a WATTOS motor that builders might recognize from the parts table.", "WATTOS Stingray", "Stingray motor", "WDM12"],
      ["Deep Cut", "Yuksel is the name of an NFR motor listed in the FTC manual.", "NFR Yuksel", "Yuksel motor", "NFR-600-100-000"],
      ["Robotics Geeks", "A voice coil motor produces direct linear force like the coil that moves a speaker cone.", "voice coil motor", "voice coil actuator", "voice coil"],
    ],
  },
  {
    id: "mech-gear", category: "Gears", prompt: "Name a kind of gear.",
    hint: "Picture the teeth on a gear or how they meet the next gear.",
    answers: [
      ["Common", "The straight teeth of a spur gear make it the example most builders recognize first.", "spur gear", "spur"],
      ["Uncommon", "A bevel gear fits where power needs to turn a corner between shafts.", "bevel gear", "bevel"],
      ["Rare", "A worm looks like a screw and can drive a gear through a large reduction.", "worm gear", "worm"],
      ["Deep Cut", "An internal ring gear carries its teeth on the inside edge where planet gears can mesh with them.", "internal gear", "internal ring gear", "ring gear"],
    ],
  },
  {
    id: "mech-wheel", category: "Drivetrains", prompt: "Name a wheel.",
    hint: "Think of the different wheels under robots, carts, and workshop equipment.",
    answers: [
      ["Common", "Mecanum wheels are easy for FTC teams to picture because their rollers sit at an angle.", "mecanum wheel", "mecanum", "mecanum wheels"],
      ["Common", "A traction wheel is a familiar choice when a drive needs grip.", "traction wheel", "traction wheels", "grippy wheel"],
      ["Uncommon", "An omni wheel has rollers that let it slide sideways as it rolls.", "omni wheel", "omniwheel", "omni", "omnidirectional wheel"],
      ["Deep Cut", "A dead wheel rolls along with the robot so a separate encoder can track its travel.", "dead wheel", "odometry wheel", "tracking wheel"],
    ],
  },
  {
    id: "mech-drive", category: "Drivetrains", prompt: "Name a drivetrain.",
    hint: "A drivetrain is the arrangement that lets a robot travel across the floor.",
    answers: [
      ["Common", "Mecanum drive is a familiar FTC layout for moving forwards, sideways, or diagonally.", "mecanum", "mecanum drive", "mecanum drivetrain"],
      ["Common", "Tank drive steers by commanding the left and right sides separately.", "tank drive", "tank", "differential drive", "skid steer"],
      // Game Manual 0, Holonomic Drivetrains: four angled omni wheels form an X-drive.
      ["Deep Cut", "An X-drive mounts four omni wheels diagonally so the robot can strafe, a layout fewer teams think to name.", "X-drive", "xdrive", "X drivetrain", "X drive train", "X wheel drive", "X wheels drive", "X wheel drivetrain", "X wheels drivetrain", "X wheels", "four omni wheels in an X", "4 omni wheels in an X"],
      ["Deep Cut", "A kiwi drive often uses three omni wheels spaced around a triangular base.", "kiwi", "kiwi drive"],
      ["Robotics Geeks", "A differential swerve module combines two motor inputs to both steer and drive its wheel.", "differential swerve", "differential swerve drive"],
    ],
  },
  {
    id: "mech-belt", category: "Power transmission", prompt: "Name a type of belt that can move a mechanism.",
    hint: "Consider the shape of a belt and how it grips a pulley.",
    answers: [
      ["Common", "A timing belt has teeth that engage matching pulley teeth without ordinary frictional slip.", "timing belt", "toothed belt", "synchronous belt"],
      ["Uncommon", "A flat belt can transfer movement by friction against a pulley.", "flat belt", "flat drive belt"],
      ["Deep Cut", "A round belt can run in a grooved pulley and is easy to route around a small mechanism.", "round belt", "round drive belt"],
      ["Deep Cut", "A V-belt wedges into its pulley groove to transmit torque.", "V belt", "vee belt", "V-belt"],
    ],
  },
  {
    id: "mech-chain", category: "Power transmission", prompt: "Name a part of a chain drive.",
    hint: "Follow the chain around its loop and think about what holds it together.",
    answers: [
      ["Common", "A sprocket is easy to spot because its teeth engage the chain.", "sprocket", "drive sprocket"],
      ["Uncommon", "A master link lets a builder join or open the loop.", "master link", "connecting link", "quick link"],
      ["Deep Cut", "An idler takes up slack or guides the chain between the main sprockets.", "idler", "idler sprocket", "chain idler"],
      ["Deep Cut", "A roller turns on its bushing as a link seats against a sprocket tooth.", "roller", "chain roller"],
    ],
  },
  {
    id: "mech-corner", category: "Power transmission", prompt: "Name a way to send power around a corner.",
    hint: "Picture a motor on one face of a frame driving something on another face.",
    answers: [
      ["Common", "A pair of bevel gears can pass rotation between intersecting shafts.", "bevel gears", "bevel gear pair", "bevel gearbox"],
      ["Uncommon", "A universal joint lets rotation pass between shafts at an angle.", "universal joint", "u joint", "cardan joint"],
      ["Rare", "A flexible shaft can carry rotation along a curved path.", "flexible shaft", "flex shaft", "flexible drive shaft"],
      ["Deep Cut", "A quarter-turn flat belt changes orientation between pulleys whose shafts point in different directions.", "quarter turn belt", "quarter twist belt", "quarter turn belt drive"],
    ],
  },
  {
    id: "mech-bearing", category: "Bearings", prompt: "Name a bearing.",
    hint: "A bearing supports motion between two parts, even if it has no balls inside.",
    answers: [
      ["Common", "A ball bearing supports a shaft with small rolling balls and is easy to find in a parts bin.", "ball bearing", "ball bearings"],
      ["Uncommon", "A sleeve bearing supports a shaft on a smooth sliding surface.", "sleeve bearing", "plain bearing", "bushing", "bush"],
      ["Rare", "A thrust bearing is built to carry force along the axis of rotation.", "thrust bearing", "axial bearing"],
      ["Robotics Geeks", "A crossed roller bearing places adjacent rollers at opposing angles so it can support a loaded rotating joint.", "crossed roller bearing", "cross roller bearing"],
    ],
  },
  {
    id: "mech-shaft-join", category: "Shafts", prompt: "Name a way to join two rotating shafts.",
    hint: "Think of a connector that lets one shaft turn the other.",
    answers: [
      ["Common", "A rigid coupler joins two aligned shafts so they turn together.", "rigid coupler", "rigid coupling", "shaft coupler", "shaft coupling"],
      ["Uncommon", "A flexible coupling can tolerate a small offset between the two shafts.", "flexible coupling", "flex coupler", "flexible shaft coupler"],
      ["Rare", "A jaw coupling passes torque through a flexible insert between two interlocking hubs.", "jaw coupling", "jaw coupler", "spider coupling"],
      ["Robotics Geeks", "An Oldham coupling uses a sliding center disk to carry rotation between parallel shafts with a small offset.", "Oldham coupling", "Oldham coupler"],
    ],
  },
  {
    id: "mech-shaft-shape", category: "Shafts", prompt: "Name a shape for a drive shaft.",
    hint: "Imagine looking straight at the end of the shaft.",
    answers: [
      ["Common", "The six flat faces of a hex shaft are familiar to builders who mount matching hubs.", "hex", "hex shaft", "hexagon", "hexagonal"],
      ["Common", "A round shaft is a straightforward shape that can run in a round bearing.", "round", "round shaft", "circle", "circular"],
      ["Uncommon", "A D-shaped shaft adds one flat that a matching hub or set screw can engage.", "D shaft", "D shaped", "D profile"],
      ["Deep Cut", "Splines form a ring of small teeth that spread torque around the shaft.", "spline", "splined", "splined shaft"],
    ],
  },
  {
    id: "mech-joint", category: "Mechanisms", prompt: "Name a joint that lets parts move.",
    hint: "Imagine how two pieces can turn, slide, or tilt relative to each other.",
    answers: [
      ["Common", "A hinge is a familiar joint that lets two pieces pivot about one axis.", "hinge", "pin joint", "hinge joint", "revolute joint"],
      ["Uncommon", "A ball joint lets a link tilt in several directions around a single point.", "ball joint", "ball and socket", "ball and socket joint"],
      ["Rare", "A sliding joint guides a part along a straight path.", "sliding joint", "slider joint", "prismatic joint"],
      ["Deep Cut", "A flexure bends a thin section of material to create a joint without a pin.", "flexure", "flexure hinge", "flexural joint"],
    ],
  },
  {
    id: "mech-linkage", category: "Linkages", prompt: "Name a linkage.",
    hint: "A linkage uses connected pieces to guide a movement.",
    answers: [
      ["Common", "A four-bar is a familiar loop of links for guiding a robot arm.", "four bar", "four bar linkage", "4 bar"],
      ["Uncommon", "A scissor linkage crosses pairs of links so an assembly can extend and fold.", "scissor linkage", "scissors", "scissor lift"],
      ["Rare", "A slider-crank connects a turning crank to a piece that travels back and forth.", "slider crank", "slider crank linkage", "crank slider"],
      ["Robotics Geeks", "A pantograph copies a point's motion at a different scale through linked parallelograms.", "pantograph", "pantograph linkage"],
    ],
  },
  {
    id: "mech-spring", category: "Mechanisms", prompt: "Name a kind of spring.",
    hint: "Springs can store energy by stretching, squashing, twisting, or bending.",
    answers: [
      ["Common", "A compression spring shortens under load and is easy to picture inside a click pen.", "compression spring", "compression"],
      ["Uncommon", "An extension spring stretches between two attachment points and pulls them back together.", "extension spring", "tension spring"],
      ["Rare", "A torsion spring pushes back against rotation around its coil.", "torsion spring", "torsional spring"],
      ["Deep Cut", "A constant-force spring unrolls a curved strip to provide a fairly steady pull over its travel.", "constant force spring", "constant force"],
    ],
  },
  {
    id: "mech-clutch", category: "Power transmission", prompt: "Name something that lets a drive slip or disconnect.",
    hint: "Picture the motor turning even while the output is stopped or moving at its own speed.",
    answers: [
      ["Common", "A clutch can connect the motor to a load and release it again.", "clutch", "friction clutch"],
      ["Uncommon", "A loose flat belt can slide over its pulley when the load resists it.", "loose belt", "slipping belt", "loose flat belt"],
      ["Rare", "A shear pin can break under an excessive load and separate the two sides of a drive.", "shear pin", "breakaway pin"],
      ["Robotics Geeks", "An overrunning clutch releases when the output overtakes the drive shaft.", "overrunning clutch", "freewheel clutch", "one way clutch"],
    ],
  },
  {
    id: "mech-brake", category: "Mechanisms", prompt: "Name a brake.",
    hint: "Think of ways a machine can resist motion or bring a moving part to a stop.",
    answers: [
      ["Common", "A disc brake squeezes pads against a rotor and is familiar from bicycles and cars.", "disc brake", "disk brake"],
      ["Uncommon", "A drum brake produces friction against the inside of a rotating drum.", "drum brake"],
      ["Rare", "A band brake tightens a strap around the outside of a drum.", "band brake", "strap brake"],
      ["Robotics Geeks", "An eddy-current brake slows a moving conductor with magnetic drag without rubbing against it.", "eddy current brake", "eddy current braking"],
    ],
  },
  {
    id: "mech-straight", category: "Linear motion", prompt: "Name a way to turn spinning into straight-line motion.",
    hint: "Imagine a turning motor that pushes a carriage down a track.",
    answers: [
      ["Common", "A rack and pinion uses a round gear to push a straight row of teeth.", "rack and pinion", "gear rack"],
      ["Uncommon", "A lead screw moves its nut along the thread when the two rotate relative to each other.", "lead screw", "leadscrew", "threaded rod"],
      ["Rare", "A crank and connecting rod push a guided slider back and forth.", "slider crank", "crank slider", "crank and connecting rod"],
      ["Deep Cut", "A Scotch yoke uses a pin on a spinning disk to drive a slotted slider.", "scotch yoke", "slotted yoke"],
    ],
  },
  {
    id: "mech-slower", category: "Gearing", prompt: "Name a way to make a motor's output turn slower.",
    hint: "Think of changes to the drive parts or the motor command.",
    answers: [
      ["Common", "Reducing the motor command is a quick way to lower its speed under the same load.", "reduce motor power", "lower power", "turn down the power", "lower speed command"],
      ["Common", "A small gear driving a larger one reduces the speed of the output shaft.", "gear reduction", "gear down", "smaller gear driving bigger gear"],
      ["Uncommon", "A larger driven pulley turns fewer times than a smaller driving pulley connected by the same belt.", "larger driven pulley", "small pulley driving a big pulley"],
      ["Deep Cut", "A two-stage reduction multiplies the reductions of two gear pairs without needing one enormous gear.", "compound reduction", "two stage reduction", "compound gear train"],
    ],
  },
  {
    id: "mech-intake", category: "Intakes", prompt: "Name a robot intake.",
    hint: "Picture the part that first brings a game piece onto the robot.",
    answers: [
      ["Common", "A roller intake spins a grippy surface against the piece to pull it in.", "roller intake", "roller", "intake rollers"],
      ["Uncommon", "A scoop can guide a piece onto the robot as the driver moves forward.", "scoop", "scoop intake", "passive scoop"],
      ["Rare", "A brush intake lets its bristles bend around an uneven object.", "brush intake", "bristle intake", "rotating brush"],
      ["Deep Cut", "A pair of counter-rotating screws can guide a piece inward along their helical surfaces.", "twin auger intake", "counter rotating augers", "screw intake"],
    ],
  },
  {
    id: "mech-release", category: "Game pieces", prompt: "Name a way to release a game piece.",
    hint: "Think about how a robot could let go after carrying an object.",
    answers: [
      ["Common", "Opening a claw lets the held piece fall or stay on its support.", "open a claw", "open the claw", "open gripper"],
      ["Uncommon", "Tipping a bucket lets gravity move the piece out.", "tip a bucket", "tilt the bucket", "dump bucket"],
      ["Rare", "Reversing intake rollers turns the collection mechanism into an ejector.", "reverse the intake", "reverse rollers", "reverse intake rollers"],
      ["Deep Cut", "A stripper plate holds the object in place while its supporting forks slide away.", "stripper plate", "withdraw forks against a stop"],
    ],
  },
  {
    id: "mech-storage", category: "Game pieces", prompt: "Name a place to store a game piece on a robot.",
    hint: "The piece might sit in a container, hang from a feature, or wait in a track.",
    answers: [
      ["Common", "A bucket is an obvious place to carry a game piece until scoring.", "bucket", "bin", "container"],
      ["Uncommon", "A hopper holds pieces above a feed opening for later release.", "hopper", "feed hopper"],
      ["Rare", "A carousel can keep separate pieces in pockets that rotate into position.", "carousel", "rotary magazine", "indexing carousel"],
      ["Deep Cut", "A serpentine channel folds a long queue of pieces into a compact space.", "serpentine channel", "serpentine magazine", "winding feed channel"],
    ],
  },
  {
    id: "mech-gripper", category: "Grippers", prompt: "Name a kind of robot gripper.",
    hint: "Consider how a robot hand might surround, pinch, or stick to an object.",
    answers: [
      ["Common", "A claw is the robot hand many teams picture first.", "claw", "claw gripper", "pincer"],
      ["Uncommon", "A suction cup grips a suitable surface by using a pressure difference.", "suction cup", "vacuum gripper", "suction gripper"],
      ["Rare", "A magnetic gripper can pick up a piece made of suitable magnetic material.", "magnetic gripper", "electromagnetic gripper", "magnet"],
      ["Robotics Geeks", "A granular jamming gripper stiffens a bag of loose grains around an object when air is drawn out.", "granular jamming gripper", "jamming gripper", "granular gripper"],
    ],
  },
  {
    id: "mech-arm-balance", category: "Robot arms", prompt: "Name a way to make an arm easier to lift.",
    hint: "Think about the load, where it sits, or something that could help support it.",
    answers: [
      ["Common", "A lighter arm puts less weight on its pivot and motor.", "lighten the arm", "lighter arm", "reduce arm weight"],
      ["Uncommon", "A counterweight on the opposite side of the pivot offsets some of the arm's load.", "counterweight", "counterbalance weight"],
      ["Rare", "An elastic band can pull in the lifting direction to help the motor.", "rubber band", "elastic assist", "elastic band counterbalance"],
      ["Schooler", "Moving the load closer to the pivot reduces the torque it applies even when its weight stays the same.", "move weight closer to pivot", "shorten the lever arm", "bring the load closer to the pivot"],
    ],
  },
  {
    id: "mech-one-way", category: "Mechanisms", prompt: "Name something that allows motion in only one direction.",
    hint: "Think about latches, moving fluids, and wheels that can coast.",
    answers: [
      ["Common", "A ratchet and pawl lets teeth pass in one direction and catches them in the other.", "ratchet", "ratchet and pawl"],
      ["Uncommon", "A check valve allows fluid to flow forward and closes against reverse flow.", "check valve", "one way valve", "non return valve"],
      ["Rare", "A cable tie slides through its head while an internal tooth resists being pulled backwards.", "zip tie", "cable tie", "nylon cable tie"],
      ["Robotics Geeks", "A sprag clutch uses wedging elements to lock when the rotation reverses.", "sprag clutch", "sprag bearing"],
    ],
  },
  {
    id: "mech-frame", category: "Robot structures", prompt: "Name a shape for a frame rail.",
    hint: "Imagine looking into the cut end of a long piece of frame.",
    answers: [
      ["Common", "A U-channel gives builders a flat base and two sides for mounting parts.", "U channel", "U shaped channel", "channel"],
      ["Uncommon", "A square tube places material around a hollow center and makes a useful frame rail.", "square tube", "square tubing", "box section"],
      ["Rare", "An angle section makes a simple rail with two faces meeting in an L.", "angle", "angle section", "L channel", "angle iron"],
      ["Deep Cut", "A hat section adds flanges to a raised channel so it can attach along both outside edges.", "hat section", "hat channel", "top hat section"],
    ],
  },
  {
    id: "mech-stiffen", category: "Robot structures", prompt: "Name a way to stiffen a frame.",
    hint: "Think about changes that could help a frame keep its shape under load.",
    answers: [
      ["Common", "Adding a brace gives the frame another path to carry the load.", "brace", "add a brace", "reinforcement bar"],
      ["Uncommon", "A gusset reinforces the corner where two rails meet.", "gusset", "corner gusset", "gusset plate"],
      ["Schooler", "Adding a diagonal turns a four-sided frame into triangles that resist changing shape.", "triangulate", "triangulation", "diagonal bracing"],
      ["Robotics Geeks", "A bonded shear panel distributes loads across a frame opening to resist racking.", "bonded shear panel", "stressed skin panel", "shear panel"],
    ],
  },
  {
    id: "mech-axial", category: "Shafts", prompt: "Name something that keeps a wheel from sliding off.",
    hint: "Look along the axle for something that would catch the wheel if it moved sideways.",
    answers: [
      ["Common", "A nut on a threaded axle end can keep a wheel in place.", "nut", "locknut", "axle nut"],
      ["Uncommon", "A shaft collar clamps around the axle beside the wheel.", "shaft collar", "clamping collar", "axle collar"],
      ["Rare", "A retaining ring fits in a shaft groove to limit sideways travel.", "circlip", "snap ring", "retaining ring", "e clip"],
      ["Deep Cut", "A cross pin passes through a hole in the axle to give a washer or hub a physical stop.", "cross pin", "cotter pin", "split pin through axle"],
    ],
  },
  {
    id: "mech-play", category: "Fit and motion", prompt: "Name something that can make a joint feel loose.",
    hint: "Think of space or movement between parts that should fit together.",
    answers: [
      ["Common", "A loose bolt lets the joined pieces shift when the load changes direction.", "loose bolt", "loose screw"],
      ["Uncommon", "A worn bearing can let a supported shaft wobble sideways.", "worn bearing", "bearing wear"],
      ["Rare", "An oversized pivot hole lets the pin move before it begins to push the link.", "oversized hole", "loose pin fit", "oversized pivot hole"],
      ["Deep Cut", "Worn splines let two mating parts twist through a small angle before their teeth carry load.", "worn splines", "spline wear", "spline backlash"],
    ],
  },
  {
    id: "mech-friction", category: "Fit and motion", prompt: "Name a way to reduce friction.",
    hint: "Think about how moving surfaces touch each other.",
    answers: [
      ["Common", "A suitable lubricant reduces rubbing between contacting surfaces.", "lubricant", "lubrication", "oil", "grease"],
      ["Uncommon", "A bearing can replace sliding contact with rolling contact.", "ball bearing", "add bearings", "roller bearing"],
      ["Rare", "Aligning the slide rails can remove side loads that make the carriage bind.", "align the rails", "straighten the rails", "align slide rails"],
      ["Deep Cut", "A low-friction wear strip gives a sliding part a replaceable contact surface.", "UHMW strip", "UHMW wear strip", "low friction wear strip"],
    ],
  },
  {
    id: "mech-travel", category: "Motion limits", prompt: "Name a way to stop a moving slide.",
    hint: "The end of the slide's travel could be detected in code or stopped by a part.",
    answers: [
      ["Common", "A hard stop physically blocks the carriage at the end of its stroke.", "hard stop", "end stop", "stop block"],
      ["Uncommon", "A limit switch tells the controller when a carriage reaches a chosen point.", "limit switch", "end switch", "microswitch"],
      ["Rare", "A software travel limit can stop the motor when its position estimate reaches a boundary.", "software limit", "soft limit", "encoder limit"],
      ["Schooler", "A spring buffer spreads the stop over a short distance so the carriage slows more gently.", "spring buffer", "spring cushioned stop", "spring bumper"],
    ],
  },
  {
    id: "mech-adjust", category: "Assembly", prompt: "Name a way to make a part adjustable.",
    hint: "Imagine moving a part to a new position and securing it there.",
    answers: [
      ["Common", "A slotted hole lets a fastener slide before it is tightened.", "slot", "slotted hole", "mounting slot"],
      ["Uncommon", "A row of holes gives the builder several repeatable mounting positions.", "multiple holes", "hole pattern", "row of mounting holes"],
      ["Rare", "A turnbuckle changes the length of a link by turning its threaded body.", "turnbuckle", "turnbuckle link"],
      ["Deep Cut", "An eccentric bushing shifts the center of a shaft slightly as the bushing rotates.", "eccentric bushing", "eccentric spacer", "eccentric mount"],
    ],
  },
  {
    id: "mech-cushion", category: "Robot structures", prompt: "Name something that can cushion a bump.",
    hint: "Think of parts or materials that give a little under a sudden load.",
    answers: [
      ["Common", "Foam padding compresses during a bump and is easy to picture on a bumper.", "foam", "foam pad", "foam bumper"],
      ["Uncommon", "A rubber bumper deforms on contact and can soften the impact.", "rubber bumper", "rubber pad", "rubber"],
      ["Rare", "A dashpot slows movement by forcing fluid through a restriction.", "dashpot", "viscous damper", "hydraulic damper"],
      ["Schooler", "A crushable honeycomb turns impact energy into permanent deformation along its cells.", "crushable honeycomb", "honeycomb crush zone", "sacrificial honeycomb"],
    ],
  },
  {
    id: "mech-center", category: "Alignment", prompt: "Name a shape that helps guide a part into place.",
    hint: "Imagine an opening that catches a slightly misaligned part and nudges it toward the middle.",
    answers: [
      ["Common", "A funnel narrows gradually so a piece entering from the side moves toward the opening.", "funnel", "funnel shape"],
      ["Uncommon", "A V-groove helps a round part settle between its two angled faces.", "V groove", "V block", "V shape"],
      ["Rare", "A chamfer on a hole gives an approaching pin an angled lead-in.", "chamfer", "chamfered hole", "chamfered edge"],
      ["Deep Cut", "A bullet-shaped pin has a rounded nose that can find the mating hole before its full diameter enters.", "bullet nose pin", "bullet shaped pin", "bullet nose locator"],
    ],
  },
];
