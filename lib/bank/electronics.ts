import type {Prompt} from "./types";

export const electronics: Prompt[] = [
  {
    id: "elec-sensor", category: "Sensors", prompt: "Name a sensor.",
    hint: "Picture a device that turns something in the real world into a reading.",
    answers: [
      ["Common", "A distance sensor is an easy first pick for a robot that needs to spot an obstacle.", "distance sensor", "range sensor", "rangefinder"],
      ["Common", "A color sensor is a familiar way for a robot to tell objects apart.", "color sensor", "colour sensor"],
      ["Deep Cut", "A potentiometer can report how far a joint has turned through a change in voltage.", "potentiometer", "rotary potentiometer"],
      ["Robotics Geeks", "A load cell senses force through tiny changes in the shape of its body.", "load cell", "loadcell"],
    ],
  },
  {
    id: "elec-switch", category: "Electronics", prompt: "Name a kind of switch.",
    hint: "Think of something that changes an electrical connection when you move it or come near it.",
    answers: [
      ["Common", "A push button closes or opens a circuit with a familiar press.", "push button", "pushbutton", "button"],
      ["Uncommon", "A toggle switch uses a small lever to select a circuit state.", "toggle", "toggle switch"],
      ["Rare", "A lever limit switch can be tripped by a mechanism at the end of its travel.", "limit switch", "lever limit switch", "microswitch"],
      ["Deep Cut", "A reed switch can change state near a magnet even with its contacts sealed inside glass.", "reed switch", "magnetic reed switch"],
    ],
  },
  {
    id: "elec-connector", category: "Wiring", prompt: "Name an electrical connector.",
    hint: "Think about the ends of cables on a robot, a computer, or a battery charger.",
    answers: [
      ["Common", "USB is an everyday connector that teams see on computers and control hardware.", "USB", "USB plug", "USB connector"],
      ["Uncommon", "An XT30 plug brings to mind the power connections on many FTC robots.", "XT30", "XT-30", "XT30 connector"],
      ["Deep Cut", "A ring terminal slides over a stud so a nut can hold the electrical connection tight.", "ring terminal", "ring lug", "ring connector"],
      ["Deep Cut", "A pogo pin uses a tiny spring to make an electrical contact that can separate again.", "pogo pin", "pogo pins", "spring loaded pogo pin"],
    ],
  },
  {
    id: "elec-insulator", category: "Materials", prompt: "Name an electrical insulator.",
    hint: "Picture a material that keeps neighboring conductors from touching electrically.",
    answers: [
      ["Common", "Rubber is a familiar example of a material used to insulate electrical parts.", "rubber", "rubber insulation"],
      ["Common", "Plastic insulation is easy to see around the wires on a robot.", "plastic", "plastic insulation"],
      ["Rare", "Porcelain is a ceramic often chosen for its ability to insulate electrical conductors.", "porcelain", "porcelain ceramic"],
      ["Schooler", "Thin sheets of mica insulate parts electrically even where heat rules out many plastics.", "mica", "mica sheet"],
    ],
  },
  {
    id: "elec-conductor", category: "Materials", prompt: "Name something that conducts electricity.",
    hint: "Think of something that could carry current across a gap in a circuit.",
    answers: [
      ["Common", "Copper is the first conductor many teams meet inside a robot wire.", "copper", "copper wire"],
      ["Uncommon", "Aluminum conducts current and is used for some power lines as well as robot frames.", "aluminum", "aluminium", "aluminum foil"],
      ["Deep Cut", "Graphite can carry current along the dark mark left by a pencil.", "graphite", "pencil lead"],
      ["Schooler", "Salt water conducts because dissolved ions can move through the liquid carrying charge.", "salt water", "saltwater", "saline"],
    ],
  },
  {
    id: "elec-protection", category: "Electronics", prompt: "Name something that protects a circuit.",
    hint: "Think about a part or design choice that helps electronics survive a mistake.",
    answers: [
      ["Common", "A fuse breaks the circuit when too much current heats its element.", "fuse", "inline fuse"],
      ["Uncommon", "A circuit breaker can interrupt excessive current and then be reset.", "circuit breaker", "breaker"],
      ["Schooler", "A keyed plug makes it physically difficult to connect power with the polarity reversed.", "keyed plug", "keyed connector"],
      ["Robotics Geeks", "A flyback diode gives current from a switched coil a path that limits the voltage spike.", "flyback diode", "freewheel diode", "freewheeling diode"],
    ],
  },
  {
    id: "elec-wire-id", category: "Wiring", prompt: "Name a way to tell two cables apart.",
    hint: "Imagine a teammate holding two loose plugs and trying to reconnect them.",
    answers: [
      ["Common", "Color coding is easy to spot even from a step away.", "color coding", "colour coding", "different colors"],
      ["Uncommon", "A written label gives the next person an actual name to match to the port.", "labels", "label maker", "write labels"],
      ["Deep Cut", "Numbered sleeves stay wrapped around each wire when grease or rubbing might lift a paper label.", "numbered sleeves", "numbered wire sleeves", "wire number sleeves"],
      ["Schooler", "Marking both ends with matching bands lets a teammate identify a cable even when its middle is hidden.", "matching bands on both ends", "label both ends", "same label on both ends"],
    ],
  },
  {
    id: "elec-wire-holder", category: "Wiring", prompt: "Name something that keeps a wire in place.",
    hint: "Picture a cable passing along the frame or around a moving mechanism.",
    answers: [
      ["Common", "Zip ties bundle wires and attach them to the frame in seconds.", "zip tie", "zip ties", "nylon cable ties", "cable ties"],
      ["Uncommon", "A reusable hook-and-loop strap lets a builder reopen the bundle after a repair.", "velcro strap", "hook and loop strap", "velcro"],
      ["Rare", "A cushioned P-clamp bolts down a wire bundle while spreading the squeeze.", "p clamp", "p-clip", "cushioned clamp"],
      ["Deep Cut", "A drag chain guides a cable through a repeatable bend as a slide moves.", "drag chain", "cable carrier", "energy chain"],
    ],
  },
  {
    id: "elec-wire-slack", category: "Wiring", prompt: "Name somewhere a wire needs room to move.",
    hint: "Picture two connected parts where the distance or angle between them can change.",
    answers: [
      ["Common", "An arm joint changes angle every time the arm lifts or lowers.", "arm joint", "arm pivot", "robot arm"],
      ["Uncommon", "An extending slide carries its far end away from the robot frame.", "linear slide", "telescoping slide", "lift slide"],
      ["Rare", "A hinged electronics cover needs enough cable to open while the wiring stays connected.", "hinged lid", "hinged electronics cover", "hinged panel"],
      ["Schooler", "A removable battery tray needs enough slack to expose the plug before the tray pulls on its wires.", "pull out battery tray", "sliding battery tray", "removable battery tray"],
    ],
  },
  {
    id: "elec-battery-load", category: "Power", prompt: "Name something that uses battery power.",
    hint: "Think of a device that can draw energy even while a robot is standing still.",
    answers: [
      ["Common", "A drive motor draws energy from the battery whenever the driver asks it to work.", "drive motor", "motor", "motors"],
      ["Uncommon", "A camera needs electrical power to capture images for the robot.", "camera", "webcam"],
      ["Deep Cut", "A servo holding a loaded arm can draw current even though the arm looks perfectly still.", "servo holding an arm", "servo holding position", "holding servo"],
      ["Schooler", "A lens heater uses battery power to keep a camera window warm enough to resist fogging.", "lens heater", "camera window heater", "camera dew heater"],
    ],
  },
  {
    id: "elec-power-source", category: "Power", prompt: "Name a source of electrical power.",
    hint: "Think about what might supply energy to a circuit in the pit or in a lab.",
    answers: [
      ["Common", "A battery is the power source teams handle whenever they prepare a robot.", "battery", "battery pack", "rechargeable battery"],
      ["Uncommon", "A solar panel turns incoming light into electrical power.", "solar panel", "solar cell", "photovoltaic panel"],
      ["Rare", "A bench supply provides adjustable electrical power for experiments at a workbench.", "bench supply", "bench power supply", "lab power supply"],
      ["Robotics Geeks", "A thermoelectric generator makes electrical power from a temperature difference across the device.", "thermoelectric generator", "teg", "thermopile generator"],
    ],
  },
  {
    id: "elec-indicator", category: "Electronics", prompt: "Name a way a robot could signal that it is ready.",
    hint: "Think of a change that a nearby driver could see, hear, or feel.",
    answers: [
      ["Common", "Turning on a green light is a familiar signal that a machine is ready.", "green light", "green led", "turn on a light"],
      ["Uncommon", "A beep can tell a driver the robot is ready without asking them to look down.", "beep", "a beep", "buzzer"],
      ["Rare", "A rumble in the controller gives the driver a private signal in a noisy room.", "controller rumble", "gamepad vibration", "rumble the controller"],
      ["Deep Cut", "A little flag driven by a servo remains readable from across the field after it rises.", "servo flag", "raise a flag", "mechanical flag"],
    ],
  },
  {
    id: "elec-beam", category: "Sensors", prompt: "Name something a beam of light could detect.",
    hint: "Imagine a light shining toward a receiver and something changing the light that reaches it.",
    answers: [
      ["Common", "An object crossing a beam casts a shadow on the receiver.", "an object", "object", "obstacle"],
      ["Uncommon", "A ball passing through an intake can briefly interrupt a beam.", "intake ball", "ball", "game piece"],
      ["Deep Cut", "Slots in a spinning disk let a light beam through in pulses that reveal wheel movement.", "slots in an encoder disk", "encoder slots", "slotted disk"],
      ["Schooler", "A shrinking loop of slack belt can cross a beam before the loss of tension is obvious to an observer.", "belt slack", "sagging belt", "slack in a belt"],
    ],
  },
  {
    id: "elec-angle", category: "Sensors", prompt: "Name a way to measure an angle.",
    hint: "Picture measuring either a bend on the workbench or a moving joint on a robot.",
    answers: [
      ["Common", "A protractor reads an angle directly against a marked scale.", "protractor", "angle protractor"],
      ["Uncommon", "A rotary encoder can track the angle of a shaft as it turns.", "rotary encoder", "encoder", "shaft encoder"],
      ["Rare", "An inclinometer measures tilt relative to gravity.", "inclinometer", "tilt meter", "clinometer"],
      ["Schooler", "Taking a photograph beside a square grid gives a builder reference lines for measuring the angle later.", "photo against graph paper", "photograph with a grid", "photo against a grid"],
    ],
  },
  {
    id: "elec-distance", category: "Sensors", prompt: "Name a way to measure distance.",
    hint: "Think of tools and sensors that could tell you how far apart two things are.",
    answers: [
      ["Common", "A tape measure is an obvious way to check distance across a field or a workbench.", "tape measure", "measuring tape"],
      ["Uncommon", "An ultrasonic sensor estimates distance from the time an echo takes to return.", "ultrasonic sensor", "sonar", "ultrasonic rangefinder"],
      ["Rare", "A measuring wheel turns distance along a path into revolutions that can be counted.", "measuring wheel", "survey wheel", "trundle wheel"],
      ["Robotics Geeks", "Stereo vision estimates distance from the shift in an object's position between two camera views.", "stereo vision", "stereo camera", "binocular disparity"],
    ],
  },
  {
    id: "elec-speed", category: "Sensors", prompt: "Name a way to measure speed.",
    hint: "Think about a moving robot, a spinning wheel, or two marks a known distance apart.",
    answers: [
      ["Common", "Timing a robot over a known distance turns two simple measurements into an average speed.", "distance divided by time", "time a known distance", "stopwatch and tape measure"],
      ["Uncommon", "Counting encoder ticks per second measures how fast a shaft is turning.", "encoder ticks per second", "ticks per second", "encoder velocity"],
      ["Rare", "A tachometer gives a direct reading of rotational speed.", "tachometer", "optical tachometer", "laser tachometer"],
      ["Deep Cut", "Stepping through video frames lets a team time motion too fast to follow with a handheld stopwatch.", "count video frames", "slow motion video", "video frame timing"],
    ],
  },
  {
    id: "elec-gamepad", category: "Controls", prompt: "Name a control on a gamepad.",
    hint: "Picture a controller in your hands and name something you could move or press.",
    answers: [
      ["Common", "A joystick is one of the first controls most drivers reach for.", "joystick", "thumbstick", "analog stick"],
      ["Uncommon", "A trigger lets a driver vary an input by squeezing it partway.", "trigger", "left trigger", "right trigger"],
      ["Rare", "Pressing the stick itself provides a button without taking a thumb off steering.", "stick click", "joystick button", "thumbstick press"],
      ["Deep Cut", "Rear paddles on some controllers give otherwise idle fingers another input.", "back paddle", "rear paddle", "paddle button"],
    ],
  },
  {
    id: "elec-driver-setting", category: "Controls", prompt: "Name something a driver could adjust.",
    hint: "Think of a setting the driver might want to change while practicing.",
    answers: [
      ["Common", "Top speed is a familiar setting to change between careful positioning and fast travel.", "top speed", "speed limit", "maximum speed"],
      ["Uncommon", "Steering sensitivity changes how strongly a small stick movement affects turning.", "steering sensitivity", "turn sensitivity"],
      ["Deep Cut", "A joystick dead zone keeps tiny movements near the center from moving the robot.", "dead zone", "stick deadband", "joystick deadzone"],
      ["Schooler", "A slew rate limit softens sudden commands so the wheels are less likely to lose traction.", "slew rate limit", "acceleration ramp", "rate of change limit"],
    ],
  },
  {
    id: "elec-loop-exit", category: "Programming", prompt: "Name a reason for a program to stop repeating a step.",
    hint: "Picture a robot doing the same thing until a particular event occurs.",
    answers: [
      ["Common", "Reaching the target is the natural time to stop repeating a movement.", "target reached", "reached the goal", "at the target"],
      ["Uncommon", "A timeout gives a repeating step an endpoint even if the expected event never happens.", "timeout", "time limit", "timer runs out"],
      ["Rare", "A driver pressing cancel can interrupt an automatic sequence before it finishes.", "operator cancel", "cancel button", "driver override"],
      ["Deep Cut", "A reading that has stopped changing can reveal a jam while a loop is still asking for movement.", "encoder stops changing", "no progress", "stalled encoder"],
    ],
  },
  {
    id: "elec-language", category: "Programming", prompt: "Name a programming language.",
    hint: "Think of a language people use to write instructions for computers or robots.",
    answers: [
      ["Common", "Java is an immediate answer for teams that write FTC robot programs.", "java", "java language"],
      ["Common", "Python comes to mind quickly because many beginners learn it early.", "python", "python 3"],
      ["Common", "C++ is familiar to robotics programmers working with embedded hardware.", "C++", "cpp", "c plus plus"],
      ["Uncommon", "C is a familiar choice for writing firmware close to the hardware.", "C", "C language"],
      ["Uncommon", "C# is a programming language that teams may know from desktop tools or game development.", "C#", "c sharp", "csharp"],
      ["Uncommon", "Kotlin is a familiar alternative for developers working with Android tools.", "kotlin"],
      ["Deep Cut", "Forth is a less frequently named language that has been used on small embedded systems.", "forth", "forth language"],
    ],
  },
  {
    id: "elec-data-type", category: "Programming", prompt: "Name a type of data a program can store.",
    hint: "Picture information in a variable or file and describe what kind of value it contains.",
    answers: [
      ["Common", "An integer is a familiar way to store a whole number such as a count.", "integer", "int", "whole number"],
      ["Common", "Text is easy to picture in a team name or a message on the screen.", "text", "string", "character string"],
      ["Uncommon", "A Boolean keeps track of a condition with two possible values.", "boolean", "bool", "true or false"],
      ["Robotics Geeks", "A quaternion stores a rotation in a form used by orientation tracking software.", "quaternion", "rotation quaternion"],
    ],
  },
  {
    id: "elec-debug-tool", category: "Programming", prompt: "Name a tool for finding a bug in code.",
    hint: "Picture a programming tool that makes a hidden mistake easier to see.",
    answers: [
      ["Common", "A print statement shows which values the program actually sees as it runs.", "print statement", "print statements", "debug print"],
      ["Uncommon", "A breakpoint pauses the program at a chosen line so a developer can inspect it.", "breakpoint", "debugger breakpoint"],
      ["Rare", "A unit test can reproduce a bug with the same input on every run.", "unit test", "unit tests"],
      ["Robotics Geeks", "A race detector looks for conflicting accesses from threads that run at the same time.", "race detector", "thread sanitizer", "threadsanitizer"],
    ],
  },
  {
    id: "elec-store", category: "Programming", prompt: "Name a place to save robot settings.",
    hint: "Think of somewhere a program could find its settings again after restarting.",
    answers: [
      ["Common", "A configuration file keeps settings in a familiar place that the program can read.", "config file", "configuration file", "settings file"],
      ["Uncommon", "A program can store a team's chosen defaults as constants in its source code.", "source code", "constants in code", "code constants"],
      ["Rare", "A database can keep separate settings for different robots or test setups.", "database", "sqlite", "sqlite database"],
      ["Deep Cut", "EEPROM retains a small calibration value even when an embedded controller loses power.", "eeprom", "onboard eeprom"],
    ],
  },
  {
    id: "elec-unit", category: "Measurement", prompt: "Name a unit used in engineering.",
    hint: "Picture the word or symbol written after a measurement.",
    answers: [
      ["Common", "Millimeters appear on drawings and rulers throughout a robotics workshop.", "millimeter", "millimetre", "mm", "millimeters"],
      ["Uncommon", "Volts describe a difference in electrical potential between two points.", "volt", "volts"],
      ["Rare", "Newtons measure force, such as the pull needed to stretch a spring.", "newton", "newtons"],
      ["Deep Cut", "A newton-meter expresses torque and is particularly handy when sizing a rotating joint.", "newton meter", "newton metre", "newton meters", "nm of torque"],
    ],
  },
  {
    id: "elec-bad-reading", category: "Sensors", prompt: "Name something that could fool a sensor.",
    hint: "Imagine that the robot and the code are fine but the surroundings have changed.",
    answers: [
      ["Common", "A hand covering the sensor can hide the very thing the robot is looking for.", "a hand", "covering the sensor", "hand in front"],
      ["Uncommon", "Bright sunlight can wash out a camera image or interfere with an optical detector.", "sunlight", "bright sunlight", "direct sun"],
      ["Deep Cut", "A shiny surface can reflect a ranging signal away from the receiver at the wrong angle.", "shiny surface", "mirror reflection", "angled reflective surface"],
      ["Schooler", "A nearby motor can distort the local magnetic field and make a compass report a false heading.", "motor near compass", "magnet next to compass", "magnetic interference"],
    ],
  },
  {
    id: "elec-noisy-reading", category: "Control systems", prompt: "Name a way to smooth a jumpy reading.",
    hint: "Think about how you could steady either the sensor itself or the numbers coming from it.",
    answers: [
      ["Common", "Averaging several readings reduces the effect of random changes in one sample.", "average", "moving average", "average the readings"],
      ["Uncommon", "A steadier mount can reduce movement that is shaking the sensor itself.", "steady mount", "mount it firmly", "secure the sensor"],
      ["Schooler", "Taking the middle of several readings keeps one wild spike from dragging the result far away.", "median filter", "take the median", "median"],
      ["Robotics Geeks", "A notch filter targets a particular vibration frequency that might otherwise dominate the signal.", "notch filter", "band stop filter", "bandstop filter"],
    ],
  },
  {
    id: "elec-time", category: "Programming", prompt: "Name something a robot could use a timer for.",
    hint: "Think about an action that depends on how long something has been happening.",
    answers: [
      ["Common", "Waiting a few seconds before a move is a familiar first use of a timer.", "delay", "waiting before moving", "wait before starting"],
      ["Uncommon", "A timer can run an intake for the same short interval on each attempt.", "time the intake", "intake duration", "timed intake"],
      ["Deep Cut", "Timing how long a button stays steady helps filter out quick false presses.", "button debounce", "debouncing", "debounce a switch"],
      ["Schooler", "A timer since the last sensor update reveals when a plausible reading has gone stale.", "detect stale data", "time since last sensor update", "stale sensor timeout"],
    ],
  },
  {
    id: "elec-mode", category: "Programming", prompt: "Name a mode a robot could have.",
    hint: "Think of a named way the same robot could behave under different circumstances.",
    answers: [
      ["Common", "Autonomous mode is familiar because a robot can run a sequence by itself.", "auto", "autonomous", "autonomous mode"],
      ["Common", "Driver control is an immediate example for anyone who has used a gamepad to steer.", "teleop", "driver control", "manual mode"],
      ["Rare", "A pit diagnostic mode can exercise one subsystem at a time while the team investigates a problem.", "diagnostic mode", "pit diagnostics", "test mode"],
      ["Deep Cut", "A limp mode lets a robot do a smaller set of useful tasks after a fault.", "limp mode", "limp home mode", "degraded mode"],
    ],
  },
  {
    id: "elec-calibration", category: "Sensors", prompt: "Name something you could use as a measurement reference.",
    hint: "Picture a known length, weight, angle, or other value you could compare a reading with.",
    answers: [
      ["Common", "A ruler provides known distances to check against a sensor's readings.", "ruler", "meter stick", "metre stick"],
      ["Uncommon", "A square provides a known right angle for checking alignment.", "carpenter square", "engineers square", "right angle square"],
      ["Rare", "A calibration weight gives a force or mass sensor a repeatable known load.", "calibration weight", "known weight", "reference mass"],
      ["Deep Cut", "A plumb line supplies a vertical reference using gravity and a hanging weight.", "plumb bob", "plumb line", "plumb weight"],
    ],
  },
  {
    id: "elec-limit", category: "Control systems", prompt: "Name something a robot should put a limit on.",
    hint: "Think about any command or measurement that might go too far.",
    answers: [
      ["Common", "A speed limit helps keep the robot controllable in tight spaces.", "speed", "drive speed", "top speed"],
      ["Uncommon", "A lift height limit keeps a mechanism from driving past its intended travel.", "lift height", "arm height", "maximum lift height"],
      ["Rare", "Limiting motor current helps reduce heat during a sustained heavy load.", "current", "motor current", "amps"],
      ["Robotics Geeks", "Limiting the accumulated integral term keeps a controller from storing up an oversized correction.", "integral windup", "integrator limit", "integral term"],
    ],
  },
  {
    id: "elec-location", category: "Navigation", prompt: "Name a way a robot could find its location.",
    hint: "Think of clues about position that might come from the wheels, the field, or something overhead.",
    answers: [
      ["Common", "Wheel encoders can estimate how far a robot has traveled from its starting spot.", "wheel encoders", "wheel odometry", "dead reckoning"],
      ["Uncommon", "A camera can recognize a field marker at a known position and use it as a reference.", "AprilTag", "AprilTags", "camera markers"],
      ["Rare", "Measuring the distances to known walls can locate a robot when its heading and the wall geometry are known.", "distance to walls", "wall ranging", "distance sensors facing walls"],
      ["Robotics Geeks", "Matching a laser scan to a map estimates position from the surrounding shapes.", "lidar scan matching", "laser scan matching", "scan matching"],
    ],
  },
  {
    id: "elec-message", category: "Communications", prompt: "Name a way two devices can send messages.",
    hint: "Think of a cable, a radio link, or a shared signaling system between devices.",
    answers: [
      ["Common", "Wi-Fi is a familiar radio connection for computers and robot controllers.", "wifi", "wi-fi", "wireless lan"],
      ["Uncommon", "Bluetooth lets nearby devices exchange messages over a short-range radio link.", "bluetooth", "bluetooth low energy", "ble"],
      ["Rare", "I2C lets a controller address several sensors through a shared pair of signal lines.", "I2C", "I²C", "iic"],
      ["Deep Cut", "An optical link sends messages in flashes of light between a transmitter and a receiver.", "infrared link", "optical link", "infrared pulses"],
    ],
  },
];
