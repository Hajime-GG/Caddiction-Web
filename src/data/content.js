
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
      "/events/cadx/cad1.jpeg",
      "/events/cadx/cad7.jpg",
      "/events/cadx/cad3.jpeg",
      "/events/cadx/cad8.jpg",
      "/events/cadx/cad9.jpg",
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
      "/events/cadence/cad4.jpg",
      "/events/cadence/cad5.jpg",
      "/events/cadence/cad6.jpg",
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
      "/events/tower/tower1.jpg",
      "/events/tower/tower2.jpg",
      "/events/tower/tower3.jpg",
      "/events/tower/tower4.jpg",
      "/events/tower/tower5.jpg",
      "/events/tower/tower6.jpg",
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
      "/events/bridge/constructix1.jpg",
      "/events/bridge/constructix2.jpg",
      "/events/bridge/constructix3.jpg",
      "/events/bridge/constructix4.jpg",
      "/events/bridge/constructix5.jpg",
      "/events/bridge/constructix6.jpg",
    ],
  },
];


export const workshops = [
  {
    number: "01",
    name: "AUTOCAD WORKSHOP",
    category: "2D DRAFTING + DESIGN",
    description: "Get hands-on with AutoCAD and learn to create precise technical drawings, layouts and professional 2D designs.",
    icon: Box,
    tags: ["AUTOCAD", "2D DESIGN", "DRAFTING"],
    images: [
      "/workshops/autocad/autocad1.jpg",
      "/workshops/autocad/autocad2.jpg",
      "/workshops/autocad/autocad3.jpg",
      "/workshops/autocad/autocad4.jpg",
    ],
  },
  {
    number: "02",
    name: "CATIA WORKSHOP",
    category: "3D MODELLING + PRODUCT DESIGN",
    description: "Explore 3D product design, from creating complex parts to understanding assemblies and engineering models.",
    icon: Layers3,
    tags: ["CATIA", "3D MODELLING", "PRODUCT DESIGN"],
    images: [
      "/workshops/catia/catia1.jpg",
      "/workshops/catia/catia2.jpg",
      "/workshops/catia/catia3.jpg",
      "/workshops/catia/catia4.jpg",
    ],
  },
  {
    number: "03",
    name: "SOLIDWORKS INSTALLATION WORKSHOP",
    category: "INSTALLATION",
    description: "Installing one of the core applications for any CAD enthusiast.",
    icon: Hammer,
    tags: ["SOLIDWORKS", "MECHANICAL", "3D DESIGN"],
    images: [
      "/workshops/solidworks/solidworks1.jpg",
      "/workshops/solidworks/solidworks2.jpg",
      "/workshops/solidworks/solidworks3.jpg",
    ],
  },
  {
    number: "04",
    name: "TINKERCAD WORKSHOP",
    category: "3D DESIGN + PROTOTYPING",
    description: "Get started with digital design through an accessible introduction to 3D modelling and creative prototyping.",
    icon: Trophy,
    tags: ["TINKERCAD", "3D DESIGN", "PROTOTYPING"],
    images: [
      "/workshops/tinkercad/tinkercad1.jpeg",
      "/workshops/tinkercad/tinkercad2.jpeg",
      "/workshops/tinkercad/tinkercad3.jpeg",
    ],
  },
];


export const principles = [
  ["01", "Learn", "Master the tools that turn engineering ideas into geometry."],
  ["02", "Build", "Stop at the screen only long enough to make something real."],
  ["03", "Compete", "Turn constraints into games, and games into engineering instincts."],
  ["04", "Share", "The fastest way to get better is to teach the person beside you."]
];
