export const projects = [
  {
    slug: "alpine",
    service: "website-development",
    name: "Alpine Index",
    summary: "An editorial field guide to mountain trails.",
    brief:
      "How can a walker compare terrain, distance and daylight without opening a dozen tabs?",
    approach:
      "A panoramic trail image anchors each route. Elevation and duration stay together in the first screen, with a compact index for comparing routes.",
    deliverables: "Route index, trail pages, responsive website",
    alt: "Alpine Index website set over layers of indigo mountain ridges",
  },
  {
    slug: "tempo",
    service: "app-development",
    name: "Tempo",
    summary: "A running app that gives pace and distance room to breathe.",
    brief: "A runner should be able to read a split in a glance while moving.",
    approach:
      "A high-contrast timer takes priority over the route map. The same chart becomes a detailed breakdown when the run ends.",
    deliverables: "Live tracker, activity log, mobile interface",
    alt: "Dark running tracker on a sky blue mobile composition",
  },
  {
    slug: "forma",
    service: "graphic-design",
    name: "Forma",
    summary: "A modular identity for a contemporary design festival.",
    brief:
      "Build a poster system that still reads as a family when the lineup changes.",
    approach:
      "The mark uses a repeating folded fan. A single spot colour and a restrained type scale connect street posters to smaller social graphics.",
    deliverables: "Identity, posters, campaign templates",
    alt: "Lime festival poster with folded black fan and bold Forma type",
  },
  {
    slug: "prism",
    service: "ui-ux-design",
    name: "Prism",
    summary: "A colour workspace for building accessible palettes.",
    brief:
      "How can designers see a colour choice in context before applying it?",
    approach:
      "Palette chips sit alongside live type samples. A selection frame doubles as a keyboard focus indicator and an anchor for editing controls.",
    deliverables: "Interaction flows, prototype, design system",
    alt: "Pink and violet swatches on a design canvas",
  },
  {
    slug: "afterlight",
    service: "video-editing",
    name: "Afterlight",
    summary: "A title sequence about the last light of the day.",
    brief: "Create a visual rhythm from a single change in the landscape.",
    approach:
      "The cut moves from wide horizons to tighter silhouettes. The title resolves as the final strip of light disappears, leaving a beat of silence.",
    deliverables: "Storyboard, title design, edit study",
    alt: "A widescreen sunset title frame above a multitrack editing timeline",
  },
  {
    slug: "relay",
    service: "crm-solutions",
    name: "Relay",
    summary: "A sales workspace built around the next follow-up.",
    brief:
      "Give an account owner one place to review conversations before a call.",
    approach:
      "A stage chart leads into a queue of open tasks. Each entry pairs the last action with its owner so a handover is easier to follow.",
    deliverables: "Pipeline model, dashboard, task workflow",
    alt: "Mint pipeline dashboard with a sales trend and task cards",
  },
  {
    slug: "atrium",
    service: "architecture-map-design",
    name: "Atrium House",
    summary: "A spatial study of a courtyard home.",
    brief:
      "Show how a central opening can bring daylight into a compact two-storey plan.",
    approach:
      "A cutaway axonometric view separates the volumes around the courtyard. A reference grid and alignment marks tie the volumes back to the plan.",
    deliverables: "Site diagram, axonometric study, plan graphics",
    alt: "Isometric courtyard house study on blue drafting paper",
  },
];
export type Project = (typeof projects)[number];
