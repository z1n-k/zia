// The film, section by section. Each shot is one filmed clip (promo/pull.py puts them in
// public/clips and their sizes in clips.json), trimmed and laid out:
//   wide   the whole window, full width, its line of type in the band beneath
//   strip  a close-up of the sidebar (filmed at 2.5×) on the left, a headline beside it
//   zoom   part of a wide clip, enlarged a little (never past 1.35×, so it stays sharp)
// Lines are two-tone: [bright part, quiet part].

export type Layout = "wide" | "strip" | "zoom";
export type Shot = {
  clip: string;
  from?: number; // first frame of the clip used
  frames?: number; // how many (the rest of the clip by default)
  layout: Layout;
  zoom?: [number, number, number, number]; // x, y, width, height in the clip's pixels
  line?: [string, string];
};
export type Section = { id: string; title: string; shots: Shot[] };

export const SECTIONS: Section[] = [
  {
    id: "colour",
    title: "Colour",
    shots: [
      { clip: "1-colour", from: 20, frames: 240, layout: "wide", line: ["The toolbar takes each site's colour.", " Every tab, every site."] },
      { clip: "1-nav", from: 0, frames: 200, layout: "zoom", zoom: [0, 0, 1420, 728], line: ["Back, forward, reload,", " drawn to move."] },
    ],
  },
  {
    id: "address",
    title: "Address bar",
    shots: [
      { clip: "2-urlbar", from: 40, frames: 165, layout: "wide", line: ["A quieter address bar.", " The site's icon as you type."] },
      { clip: "2-switch", from: 30, frames: 130, layout: "wide", line: ["Open tabs,", " one keystroke away."] },
    ],
  },
  {
    id: "tabs",
    title: "Tabs",
    shots: [
      { clip: "3-hover", from: 15, frames: 200, layout: "wide", line: ["Hover a tab.", " See the page."] },
      { clip: "3-numbers", from: 10, frames: 130, layout: "wide", line: ["Hold ⌘.", " Every tab, numbered."] },
      { clip: "3-undo", from: 10, frames: 120, from: 10, layout: "wide", line: ["⌘Z.", " Closed tabs come back."] },
      { clip: "3-drag-essential", layout: "wide", line: ["Drag up.", " It becomes an essential."] },
    ],
  },
  {
    id: "folders",
    title: "Folders",
    shots: [
      { clip: "4-colours", layout: "strip", line: ["Glass folders,", " in eight colours."] },
      { clip: "4-archive", from: 20, frames: 230, layout: "wide", line: ["A sheet for every tab.", " Past three, an archive box."] },
      { clip: "4-empty-drop", layout: "strip", line: ["Empty folders", " wait for a tab."] },
      { clip: "4-spring", layout: "strip", line: ["Open and shut,", " on a spring."] },
      { clip: "4-icon", from: 30, frames: 170, layout: "wide", line: ["5,166 icons.", " Search them all."] },
      { clip: "4-tinted-card", layout: "wide", line: ["Hover a folder.", " Its tabs, in its colour."] },
    ],
  },
  {
    id: "glance",
    title: "Glance",
    shots: [
      { clip: "5-genie", from: 20, frames: 170, layout: "wide", line: ["Glance grows", " out of the link."] },
      { clip: "5-essential", from: 10, frames: 170, layout: "wide", line: ["From an essential,", " it springs."] },
    ],
  },
  {
    id: "frosted",
    title: "Frosted",
    shots: [
      { clip: "6-compact", layout: "wide", line: ["Compact mode,", " frosted over the page."] },
      { clip: "6-glass", from: 0, frames: 170, layout: "strip", line: ["Glass essentials,", " lit by the pointer."] },
    ],
  },
  {
    id: "split",
    title: "Split",
    shots: [{ clip: "7-split", from: 0, frames: 200, layout: "wide", line: ["Drag onto the page.", " Split it."] }],
  },
  {
    id: "media",
    title: "Media",
    shots: [
      { clip: "8-music", layout: "strip", line: ["Music,", " in the artwork's colours."] },
      { clip: "8-multiview", from: 30, frames: 90, layout: "wide", line: ["Four videos.", " One tab."] },
    ],
  },
  {
    id: "more",
    title: "More",
    shots: [
      { clip: "9-find", from: 30, frames: 170, layout: "wide", line: ["Find in page,", " redrawn."] },
      { clip: "9-library", from: 0, frames: 160, layout: "wide", line: ["The Library,", " in Zia's hand."] },
      { clip: "9-history", from: 0, frames: 140, layout: "wide", line: ["History,", " beside the page."] },
      { clip: "9-pdf", layout: "wide", line: ["PDFs,", " cleaner."] },
    ],
  },
  {
    id: "light",
    title: "Light",
    shots: [
      { clip: "10-colour", layout: "wide", line: ["And in light.", ""] },
      { clip: "10-folders", layout: "strip", line: ["Every part of it,", " both ways."] },
      { clip: "10-hover", layout: "wide", line: ["Hover cards,", " in light."] },
      { clip: "10-urlbar", layout: "wide", line: ["The address bar,", " in light."] },
    ],
  },
];

export const DARK = SECTIONS.filter((s) => s.id !== "light").map((s) => s.id);
export const LIGHT = ["light"];
