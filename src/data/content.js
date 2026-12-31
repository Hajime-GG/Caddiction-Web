
import { Box, Hammer, Layers3, Trophy } from "lucide-react";

export const tools = [
  { name: "AutoCAD", short: "2D / Drafting", icon: "⌘", image: "/tools/autocad_transparent.png", size: "w-32 h-32" },
  { name: "SolidWorks", short: "3D / Mechanical", icon: "⌘", image: "/tools/solidworks_transparent.png", size: "w-32 h-32" },
  { name: "CATIA", short: "3D / Product", icon: "⌘", image: "/tools/dscatia_transparent.png", size: "w-32 h-32" },
  { name: "ANSYS", short: "Simulation", icon: "⌘", image: "/tools/ansys_transparent.png", size: "w-80 h-28" },
  { name: "STAAD.Pro", short: "Structures", icon: "⌘", image: "/tools/staadpro.jpg", size: "w-32 h-32" },
  { name: "SketchUp", short: "Make it real", icon: "⌘", image: "/tools/sketchup_transparent.png", size: "w-32 h-32" },
  { name: "Blender", short: "Make it real", icon: "⌘", image: "/tools/blender_transparent.png", size: "w-32 h-32"  },
  { name: "3D Printing", short: "Make it real", icon: "⌘", image: "/tools/3dprinter_transparent.png", size: "w-32 h-32"  }
];


export const events = [
  {
    number: "01",
    name: "CADX",
    category: "2D + 3D MODELLING",
    description:
      "A modelling challenge where participants turn an engineering idea into a precise 2D or 3D digital model.",
    icon: Box,
    accent: "cadx",
    tags: ["2D", "3D", "MODELLING"],
    images: [
      "/events/cadx/1.jpg",
      "/events/cadx/2.jpg",
      "/events/cadx/3.jpg",
    ],
  },

  {
    number: "02",
    name: "CADENCE",
    category: "AUTOCAD DRAFTING",
    description:
      "A drafting competition focused on accuracy, speed and the ability to communicate an idea through technical drawings.",
    icon: Layers3,
    accent: "cadence",
    tags: ["AUTOCAD", "DRAFTING", "PRECISION"],
    images: [
      "/events/cadence/1.jpg",
      "/events/cadence/2.jpg",
      "/events/cadence/3.jpg",
    ],
  },

  {
    number: "03",
    name: "TOOTHPICK TOWER",
    category: "STRUCTURAL CHALLENGE",
    description:
      "Build the tallest structure possible from toothpicks while keeping it stable enough to survive the load.",
    icon: Trophy,
    accent: "tower",
    tags: ["STRUCTURE", "BUILD", "LOAD"],
    images: [
      "/events/toothpick-tower/1.jpg",
      "/events/toothpick-tower/2.jpg",
      "/events/toothpick-tower/3.jpg",
    ],
  },

  {
    number: "04",
    name: "ICE-CREAM STICK BRIDGE",
    category: "DESIGN + FABRICATION",
    description:
      "Engineering meets creativity. Teams design and construct a bridge from ice-cream sticks and put their structure to the test.",
    icon: Hammer,
    accent: "bridge",
    tags: ["BRIDGE", "FABRICATION", "LOAD"],
    images: [
      "/events/ice-cream-bridge/1.jpg",
      "/events/ice-cream-bridge/2.jpg",
      "/events/ice-cream-bridge/3.jpg",
    ],
  },
];

export const principles = [
  ["01", "Learn", "Master the tools that turn engineering ideas into geometry."],
  ["02", "Build", "Stop at the screen only long enough to make something real."],
  ["03", "Compete", "Turn constraints into games, and games into engineering instincts."],
  ["04", "Share", "The fastest way to get better is to teach the person beside you."]
];
