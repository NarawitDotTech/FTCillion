import type {Prompt} from "./types";

export const workshop: Prompt[] = [
  {
    id: "shop-cutting-tool", category: "Shop tools", prompt: "Name a cutting tool.",
    hint: "Picture a tool that separates one piece of material into two.",
    answers: [
      ["Common", "Scissors are a first choice for cutting paper templates or thin fabric.", "scissors", "a pair of scissors"],
      ["Uncommon", "A hacksaw is a familiar hand tool for cutting metal stock to length.", "hacksaw", "hack saw"],
      ["Rare", "A band saw lets a builder guide stock past a continuous cutting blade.", "band saw", "bandsaw"],
      ["Deep Cut", "A nibbler cuts a sheet in small bites, which is handy for an opening inside a panel.", "nibbler", "sheet metal nibbler"],
    ],
  },
  {
    id: "shop-marking", category: "Shop tools", prompt: "Name a tool for marking a part.",
    hint: "Think of how a builder leaves a line, dot, or temporary mark on stock.",
    answers: [
      ["Common", "A marker leaves a line that is easy to see across a sheet.", "marker", "permanent marker", "sharpie"],
      ["Uncommon", "A pencil leaves a fine, erasable line on a wood prototype.", "pencil", "carpenter pencil"],
      ["Deep Cut", "A center punch leaves a small dent where a hole should begin.", "center punch", "centre punch"],
      ["Schooler", "A transfer punch reaches through an existing hole to mark the matching center on the next part.", "transfer punch", "hole transfer punch"],
    ],
  },
  {
    id: "shop-hold-work", category: "Shop tools", prompt: "Name a way to hold a part still.",
    hint: "Picture a loose piece sitting on the workbench while someone needs both hands.",
    answers: [
      ["Common", "A clamp is an obvious way to secure a workpiece to a bench.", "clamp", "clamps", "clamp it down"],
      ["Common", "A bench vise grips a part between two jaws.", "vise", "vice", "bench vise", "bench vice"],
      ["Deep Cut", "Double-sided tape can hold a thin sheet flat for light work.", "double sided tape", "double-sided tape fixture"],
      ["Schooler", "A V-block gives round stock two lines of contact so a clamp can hold it without rolling.", "v block and clamp", "clamped v block", "v block"],
    ],
  },
  {
    id: "shop-measure-tool", category: "Measurement", prompt: "Name a measuring tool.",
    hint: "Think of an instrument that tells a builder a size, angle, or distance.",
    answers: [
      ["Common", "A ruler is a first measuring tool many builders learn to use.", "ruler", "steel rule"],
      ["Common", "Calipers are a familiar way to measure the outside or inside of a part.", "calipers", "caliper", "digital calipers", "vernier calipers"],
      ["Rare", "A micrometer gives a precise reading between its spindle and anvil.", "micrometer", "outside micrometer"],
      ["Deep Cut", "A feeler gauge measures a narrow gap by slipping in blades of known thickness.", "feeler gauge", "feeler gauges", "feeler gage"],
      ["Robotics Geeks", "An autocollimator measures tiny changes in angle by detecting where reflected light returns.", "autocollimator", "optical autocollimator"],
    ],
  },
  {
    id: "shop-smooth-edge", category: "Fabrication", prompt: "Name a way to smooth an edge.",
    hint: "Imagine a freshly cut edge that feels rough or sharp.",
    answers: [
      ["Common", "Sandpaper wears away small bumps and is easy to use on a variety of parts.", "sandpaper", "sand it", "sanding"],
      ["Uncommon", "A file lets a builder smooth a metal edge a little at a time.", "file", "filing", "metal file"],
      ["Rare", "A deburring blade shaves off the thin lip left by a cut.", "deburring tool", "deburring blade", "deburr it"],
      ["Deep Cut", "A tumbling barrel rubs abrasive media against the edges of many small parts at once.", "tumbling", "tumble deburring", "tumbling barrel"],
    ],
  },
  {
    id: "shop-bend-sheet", category: "Fabrication", prompt: "Name a way to bend a sheet.",
    hint: "Think of a tool, form, or hand motion that changes a flat sheet into a curved or angled piece.",
    answers: [
      ["Common", "Thin sheet can be bent by hand around a simple shape.", "by hand", "hand bending", "bend it by hand"],
      ["Uncommon", "Folding a sheet over a bench edge gives a straight line to bend around.", "over a table edge", "bench edge", "over a bench edge"],
      ["Rare", "A sheet metal brake holds a sheet while forming a straight bend.", "sheet metal brake", "bending brake", "press brake"],
      ["Deep Cut", "Slip rolls gradually curl a sheet into a smooth arc as it travels between rollers.", "slip roller", "slip rolls", "slip roll"],
    ],
  },
  {
    id: "shop-hole", category: "Fabrication", prompt: "Name a way to make a hole.",
    hint: "Picture a solid piece of material and something that could make an opening in it.",
    answers: [
      ["Common", "Drilling is the first method many teams use for a mounting hole.", "drill", "drilling", "drill bit"],
      ["Uncommon", "A punch shears out a piece of sheet material to leave an opening.", "hole punch", "punch", "punching"],
      ["Rare", "A hole saw cuts around the outside of a large circular opening.", "hole saw", "holesaw"],
      ["Schooler", "Designing the hole into a print leaves space as the part is made and saves a later operation.", "model it into the print", "print the hole in place", "leave a hole in the 3d print"],
    ],
  },
  {
    id: "shop-adhesive", category: "Materials", prompt: "Name an adhesive.",
    hint: "Think of a substance or sticky product that can hold two surfaces together.",
    answers: [
      ["Common", "Hot glue is a familiar adhesive for a quick prototype.", "hot glue", "hot melt glue"],
      ["Common", "Super glue is easy to name because a small drop bonds many close-fitting surfaces.", "super glue", "superglue", "cyanoacrylate", "ca glue"],
      ["Uncommon", "Two-part epoxy hardens after its resin and hardener are mixed.", "epoxy", "two part epoxy", "epoxy glue"],
      ["Deep Cut", "Retaining compound bonds close-fitting cylindrical parts such as a sleeve in a bore.", "retaining compound", "bearing retaining compound"],
    ],
  },
  {
    id: "shop-polymer", category: "Materials", prompt: "Name a plastic.",
    hint: "Think of a sheet, molded part, or printer filament and what it is made of.",
    answers: [
      ["Common", "PLA is a familiar answer for teams that print prototypes.", "pla", "polylactic acid"],
      ["Common", "Polycarbonate is easy to recognize in clear protective panels.", "polycarbonate", "lexan"],
      ["Uncommon", "Nylon appears both in flexible hardware and in tough printed parts.", "nylon", "polyamide"],
      ["Deep Cut", "Acetal machines cleanly and is sometimes chosen for low-friction sliding parts.", "acetal", "delrin", "pom", "polyoxymethylene"],
    ],
  },
  {
    id: "shop-metal", category: "Materials", prompt: "Name a metal.",
    hint: "Look beyond the frame and think about tools, contacts, fasteners, and bearings.",
    answers: [
      ["Common", "Aluminum is an obvious pick because teams see it in robot frames.", "aluminum", "aluminium"],
      ["Common", "Steel is a familiar metal in screws, shafts, and workshop tools.", "steel"],
      ["Uncommon", "Copper often hides under insulation even though it carries power around the robot.", "copper"],
      ["Rare", "Bronze is a less obvious choice that builders may recognize from plain bearings.", "bronze"],
    ],
  },
  {
    id: "shop-sheet", category: "Materials", prompt: "Name a material that comes in sheets.",
    hint: "Picture a flat piece you could buy and cut several smaller parts from.",
    answers: [
      ["Common", "Cardboard comes in sheets that are easy to cut for a mock-up.", "cardboard", "corrugated cardboard"],
      ["Common", "Aluminum sheet is familiar stock for making panels and brackets.", "sheet aluminum", "aluminum", "aluminium"],
      ["Uncommon", "Plywood comes in flat panels that can be cut into sturdy prototype parts.", "plywood", "birch plywood"],
      ["Rare", "Cork sheet can be cut into small pads for cushioning or grip.", "cork", "cork sheet"],
    ],
  },
  {
    id: "shop-squishy", category: "Materials", prompt: "Name a material that squashes.",
    hint: "Picture something you could squeeze between a pair of gripping fingers.",
    answers: [
      ["Common", "Foam visibly compresses when pressed and is a natural first example.", "foam", "foam rubber"],
      ["Common", "A sponge has open spaces that collapse when squeezed.", "sponge", "sponge material"],
      ["Uncommon", "Silicone rubber changes shape under pressure and can make a compliant pad.", "silicone", "silicone rubber"],
      ["Deep Cut", "Felt compresses as its fibers shift, which makes it useful as a thin cushioning layer.", "felt", "wool felt"],
    ],
  },
  {
    id: "shop-fastener", category: "Assembly", prompt: "Name a fastener.",
    hint: "Picture something you install to keep two pieces attached.",
    answers: [
      ["Common", "A screw is one of the first fasteners teams reach for during assembly.", "screw", "screws", "machine screw"],
      ["Common", "A bolt is a familiar fastener for joining frame pieces.", "bolt", "bolts", "hex bolt"],
      ["Rare", "A rivet forms a fixed joint by deforming as it is installed.", "rivet", "pop rivet", "blind rivet"],
      ["Deep Cut", "A circlip snaps into a groove to keep another part from sliding off a shaft.", "circlip", "retaining ring", "snap ring"],
    ],
  },
  {
    id: "shop-coat", category: "Materials", prompt: "Name a surface finish.",
    hint: "Think of the outside of a finished part and how it got its look or texture.",
    answers: [
      ["Common", "Paint is a familiar way to color and cover a finished surface.", "paint", "spray paint", "painted finish"],
      ["Uncommon", "Polishing makes a surface smoother and can give it a shine.", "polished", "polishing", "polished finish"],
      ["Rare", "Powder coating forms a durable layer after the applied powder cures.", "powder coating", "powder coat"],
      ["Deep Cut", "Bead blasting gives a part a matte texture by striking it with small beads.", "bead blasting", "bead blasted finish"],
    ],
  },
  {
    id: "shop-make-part", category: "Fabrication", prompt: "Name a way to make a part.",
    hint: "Imagine starting with raw material and ending with a usable piece.",
    answers: [
      ["Common", "A 3D printer builds a part in layers from a digital model.", "3d printing", "3d print", "print it"],
      ["Uncommon", "A mill cuts material away from a blank to make the part's shape.", "milling", "cnc milling", "machine it on a mill"],
      ["Rare", "Casting allows material to take the shape of a mold as it solidifies.", "casting", "cast it", "pour it into a mold"],
      ["Deep Cut", "Vacuum forming pulls a softened sheet against a mold to make a thin shell.", "vacuum forming", "vacuum form", "vac forming"],
    ],
  },
  {
    id: "shop-print-setting", category: "3D printing", prompt: "Name a 3D printer setting.",
    hint: "Think of something you could change before printing the same model again.",
    answers: [
      ["Common", "Infill is a familiar setting that changes the structure inside a print.", "infill", "infill density", "infill percentage"],
      ["Common", "Layer height sets the thickness of each printed layer.", "layer height", "layer thickness"],
      ["Uncommon", "Nozzle temperature affects how the plastic flows during a print.", "nozzle temperature", "hotend temperature", "printing temperature"],
      ["Deep Cut", "Seam position controls where layer starts collect on the outside of a part.", "seam position", "z seam", "seam placement"],
      ["Robotics Geeks", "Input shaping changes motion commands to reduce the vibrations that leave ripples on a print.", "input shaping", "input shaper", "input shaping frequency"],
    ],
  },
  {
    id: "shop-print-flaw", category: "3D printing", prompt: "Name a 3D printing problem.",
    hint: "Picture a print that looks different from its model or fails before it finishes.",
    answers: [
      ["Common", "A print coming off the bed is a familiar cause of failed first layers.", "poor bed adhesion", "not sticking", "print came off the bed"],
      ["Uncommon", "Stringing leaves thin strands between features when the nozzle travels.", "stringing", "strings between parts"],
      ["Rare", "A layer shift leaves the rest of a print offset from the layers below.", "layer shift", "layer shifting", "shifted layers"],
      ["Deep Cut", "Elephant's foot is a widened first layer that can keep two otherwise accurate parts from fitting.", "elephant foot", "elephant's foot", "elephants foot"],
    ],
  },
  {
    id: "shop-jig", category: "Assembly", prompt: "Name a workshop jig or guide.",
    hint: "Think of a homemade or purchased aid that helps repeat the same operation.",
    answers: [
      ["Common", "A drill guide helps a builder put a hole where it belongs.", "drill guide", "drilling jig", "drill jig"],
      ["Uncommon", "A fence gives a workpiece a straight reference to slide along.", "fence", "rip fence", "saw fence"],
      ["Rare", "A stop block lets a builder cut several pieces to the same length.", "stop block", "length stop"],
      ["Deep Cut", "A winding jig spaces turns of cord or wire consistently around a form.", "winding jig", "coil winding jig"],
    ],
  },
  {
    id: "shop-cad-action", category: "CAD", prompt: "Name a CAD command.",
    hint: "Think of a button or action in a program used to draw or change a part.",
    answers: [
      ["Common", "Extrude is an early CAD command for turning a flat sketch into a solid.", "extrude", "extrusion", "pad"],
      ["Uncommon", "A fillet rounds an edge that would otherwise end in a sharp corner.", "fillet", "edge fillet"],
      ["Rare", "A loft joins differently shaped profiles into one changing surface or solid.", "loft", "loft feature"],
      ["Deep Cut", "A shell removes the inside of a solid while keeping a wall of chosen thickness.", "shell", "shell command", "shell feature"],
    ],
  },
  {
    id: "shop-drawing-view", category: "CAD", prompt: "Name a view on an engineering drawing.",
    hint: "Imagine looking at the part from another side or revealing what is hidden inside.",
    answers: [
      ["Common", "A front view shows the part from a familiar straight-on direction.", "front", "front view", "front elevation"],
      ["Common", "A top view looks down onto the part's plan shape.", "top", "top view", "plan view"],
      ["Uncommon", "An isometric view makes several faces visible in one picture.", "isometric", "isometric view"],
      ["Deep Cut", "A section view reveals hidden geometry by showing the part as if it were cut through.", "section", "section view", "cross section"],
    ],
  },
  {
    id: "shop-sketch-rule", category: "CAD", prompt: "Name a rule for a CAD sketch.",
    hint: "Think of a relationship that tells drawn lines, points, or circles how to behave.",
    answers: [
      ["Common", "Horizontal is an easy rule to picture because it keeps a line level in the sketch.", "horizontal", "horizontal constraint"],
      ["Uncommon", "A parallel constraint keeps two lines running in the same direction.", "parallel", "parallel constraint"],
      ["Rare", "Concentric circles keep the same center when their sizes change.", "concentric", "concentricity", "same center"],
      ["Deep Cut", "A tangent constraint makes two curves meet with the same local direction.", "tangent", "tangency", "tangent constraint"],
    ],
  },
  {
    id: "shop-drawing-size", category: "CAD", prompt: "Name a dimension on a part drawing.",
    hint: "Think of a labeled distance, size, or angle a builder needs.",
    answers: [
      ["Common", "Overall length is a natural first dimension for describing a part.", "length", "overall length"],
      ["Uncommon", "A hole diameter tells a builder how wide an opening needs to be.", "hole diameter", "diameter of a hole"],
      ["Rare", "A bend angle tells a builder how far a folded part changes direction.", "bend angle", "angle of a bend"],
      ["Deep Cut", "A countersink depth controls how far a tapered screw head sits below or above a face.", "countersink depth", "depth of the countersink"],
    ],
  },
  {
    id: "shop-copy-outline", category: "Fabrication", prompt: "Name a way to copy a shape.",
    hint: "Imagine needing a second outline that matches an existing part.",
    answers: [
      ["Common", "Tracing around the original makes a quick outline on the new material.", "tracing", "trace it", "trace around it"],
      ["Uncommon", "A paper template carries an outline from one sheet to another.", "template", "paper template", "use a stencil"],
      ["Rare", "A contour gauge takes an impression of a profile with sliding pins.", "contour gauge", "profile gauge", "pin gauge contour tool"],
      ["Schooler", "Scanning a flat part beside a ruler gives the outline a scale you can recover in CAD.", "scan it with a ruler", "scan next to a ruler", "scan with a scale reference"],
      ["Robotics Geeks", "Structured-light scanning projects a pattern onto a part and uses its distortion to capture the surface in three dimensions.", "structured light scanning", "structured light scanner"],
    ],
  },
  {
    id: "shop-clearance", category: "Assembly", prompt: "Name a reason to leave a gap.",
    hint: "Picture two nearby parts and think about what might need space between them.",
    answers: [
      ["Common", "A moving part needs clearance so it can travel without hitting its neighbor.", "room for movement", "so parts can move", "avoid collisions"],
      ["Uncommon", "Space around a fastener lets a tool reach it later.", "tool access", "room for a wrench", "screwdriver access"],
      ["Rare", "A gap can provide a path for air to cool a warm component.", "airflow", "ventilation", "cooling airflow"],
      ["Schooler", "Leaving room for tolerance stack-up lets slightly different real parts fit together.", "tolerance stackup", "allow for tolerance stack up", "accumulated tolerances"],
    ],
  },
  {
    id: "shop-assembly-order", category: "Assembly", prompt: "Name something to plan before assembly.",
    hint: "Imagine checking your plan just before you start putting separate pieces together.",
    answers: [
      ["Common", "Checking which parts are needed is an obvious way to prepare for assembly.", "parts list", "what parts are needed", "bill of materials"],
      ["Uncommon", "Choosing tools in advance saves trips to the drawer during the build.", "tools needed", "which tools to use", "tool list"],
      ["Rare", "Planning a cable route helps keep a harness out of the moving parts.", "wire routing", "cable routing", "where wires go"],
      ["Schooler", "Installing a trapped nut first avoids closing the frame before anyone can reach the fastening point.", "put captive nuts in first", "install trapped nuts before closing the frame", "when to install captive nuts"],
    ],
  },
  {
    id: "shop-lock-screw", category: "Assembly", prompt: "Name a way to keep a screw tight.",
    hint: "Think of a choice that helps a threaded joint resist loosening.",
    answers: [
      ["Common", "A locking nut is a familiar way to resist loosening under vibration.", "locknut", "lock nut", "nyloc nut", "nylon insert lock nut"],
      ["Common", "Threadlocker resists rotation after it cures in a suitable threaded joint.", "threadlocker", "thread locker", "threadlocking adhesive"],
      ["Rare", "A jam nut locks against a second nut on the same thread.", "jam nut", "double nut", "two nuts locked together"],
      ["Deep Cut", "A tab washer has a tab that bends against a flat to block rotation.", "tab washer", "locking tab washer"],
    ],
  },
  {
    id: "shop-turn-tool", category: "Shop tools", prompt: "Name a tool that turns a screw.",
    hint: "Think of the shape on a screw head and what could engage it.",
    answers: [
      ["Common", "A screwdriver is the immediate tool many builders picture for a screw.", "screwdriver", "screw driver", "phillips screwdriver"],
      ["Common", "A hex key fits the socket heads seen on many robots.", "hex key", "allen key", "allen wrench"],
      ["Uncommon", "A Torx driver fits a six-lobed recess in a matching screw head.", "torx driver", "torx key", "torx screwdriver"],
      ["Deep Cut", "An offset screwdriver can turn a screw when a straight driver would hit a nearby wall.", "offset screwdriver", "right angle screwdriver", "offset driver"],
    ],
  },
  {
    id: "shop-flat", category: "Measurement", prompt: "Name a way to check if a part is flat.",
    hint: "Think of something you could compare the surface against to see a bow or high spot.",
    answers: [
      ["Common", "Setting a plate on a flat table and checking for rocking gives a quick rough check.", "see if it rocks", "rock it on a flat table", "wobble test"],
      ["Uncommon", "A straightedge laid across the face can reveal a gap beneath it.", "straightedge", "straight edge", "look under a ruler"],
      ["Rare", "Sweeping a dial indicator across a supported part reveals changes in surface height.", "dial indicator", "indicator sweep", "dial gauge sweep"],
      ["Deep Cut", "A light transfer of marking blue from a reference plate reveals the high spots that touch first.", "marking blue on a surface plate", "spotting blue", "blue transfer from a surface plate"],
    ],
  },
  {
    id: "shop-consumable", category: "Shop tools", prompt: "Name something a workshop uses up.",
    hint: "Think of a supply that needs replacing after enough builds.",
    answers: [
      ["Common", "Tape is a familiar workshop supply that disappears one strip at a time.", "tape", "masking tape"],
      ["Uncommon", "Sandpaper loses its cutting ability as the abrasive wears or clogs.", "sandpaper", "sanding sheets"],
      ["Rare", "Solder gets used up a little at a time as electrical joints are made.", "solder", "solder wire"],
      ["Deep Cut", "Hacksaw blades dull over repeated cuts even though the handle stays in service.", "hacksaw blades", "hack saw blade", "replacement hacksaw blade"],
    ],
  },
  {
    id: "shop-test-joint", category: "Testing", prompt: "Name a way to test a joint.",
    hint: "Picture two connected pieces and a way to check how the connection behaves.",
    answers: [
      ["Common", "A gentle pull is an easy first check for a loose connection.", "pull on it", "pull test", "tug test"],
      ["Uncommon", "Twisting the joined pieces checks whether they can turn relative to each other.", "twist test", "twist it", "torsion test"],
      ["Rare", "Cycling a joint repeatedly can expose loosening that a single movement misses.", "cycle test", "repeated loading", "fatigue test"],
      ["Schooler", "A line across a joint makes even a small slip visible after the joint has been loaded.", "draw a line across the joint", "witness mark", "mark both sides to detect slip"],
    ],
  },
  {
    id: "shop-lighten", category: "Fabrication", prompt: "Name a way to make a part lighter.",
    hint: "Think about material, shape, or areas that carry very little load.",
    answers: [
      ["Common", "Removing material with a pattern of holes is a familiar weight-saving idea.", "drill holes", "lightening holes", "cut holes"],
      ["Uncommon", "A lighter material can reduce mass while keeping the same outer shape.", "use a lighter material", "lower density material", "change the material"],
      ["Rare", "Hollow tubing puts material around the outside while leaving the center empty.", "use hollow tube", "hollow it out", "make it hollow"],
      ["Schooler", "Ribs let a plate keep stiffness where it needs it while the spaces between them stay thin.", "ribs and thin walls", "thin walls reinforced with ribs", "ribbed thin wall"],
    ],
  },
  {
    id: "shop-orientation", category: "Assembly", prompt: "Name a way to tell which side goes up.",
    hint: "Think about what a builder could see or feel while installing a part.",
    answers: [
      ["Common", "An arrow on the part makes its intended orientation easy to see.", "arrow", "up arrow", "draw an arrow"],
      ["Uncommon", "Color coding lets a builder match the correct face to the surrounding assembly.", "color coding", "colour coding", "matching colors"],
      ["Rare", "A notch on one side helps a builder recognize the correct orientation by touch.", "notch", "alignment notch", "feel for a notch"],
      ["Schooler", "An asymmetric hole pattern only lines up in the intended orientation, so the geometry checks the assembly.", "asymmetric hole pattern", "asymmetrical mounting holes", "offset mounting hole"],
    ],
  },
];
