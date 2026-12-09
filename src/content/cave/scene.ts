// Cave of the Data — the underground scene (as in sketch 1).
// -----------------------------------------------------------------------------
// A miner stands at a sorting table with one gem for every field filled in on
// this page. Across the cave wait the buyers: one figure per tracker company
// that was actually seen on the page, in that company's shirt, with a banknote
// in hand. Dashed trails run from the table to each buyer.
//
// Built with createElementNS only (no innerHTML), so no page text can ever be
// parsed as markup.

import { shirtFor } from "../miners/shirts";

const NS = "http://www.w3.org/2000/svg";

export function svg(
  tag: string,
  attrs: Record<string, string | number> = {},
  ...children: (SVGElement | string)[]
): SVGElement {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  for (const child of children) {
    if (typeof child === "string") node.appendChild(document.createTextNode(child));
    else node.appendChild(child);
  }
  return node;
}

export interface SceneGem {
  /** Sensitivity of the field in [0,1]: decides the colour of the gem. */
  sensitivity: number;
}

const W = 640;
const H = 190;
const GROUND = 160;
const OUTLINE = "#1d1712";

/** Gem colour: calm blue for a tick box, hot pink for a date of birth. */
export function gemColor(sensitivity: number): string {
  if (sensitivity >= 0.85) return "#ff4f8b";
  if (sensitivity >= 0.7) return "#ff9f43";
  if (sensitivity >= 0.5) return "#ffd84d";
  return "#7fd8ff";
}

export function gemShape(cx: number, cy: number, r: number, color: string): SVGElement {
  const pts = [
    [cx - r, cy - r * 0.35],
    [cx - r * 0.55, cy - r],
    [cx + r * 0.55, cy - r],
    [cx + r, cy - r * 0.35],
    [cx, cy + r * 1.1],
  ]
    .map(([x, y]) => `${x!.toFixed(1)},${y!.toFixed(1)}`)
    .join(" ");
  return svg(
    "g",
    {},
    svg("polygon", { points: pts, fill: color, stroke: OUTLINE, "stroke-width": 1.4 }),
    svg("polyline", {
      points: `${cx - r},${cy - r * 0.35} ${cx},${cy + r * 1.1} ${cx + r},${cy - r * 0.35}`,
      fill: "none",
      stroke: OUTLINE,
      "stroke-width": 0.8,
      opacity: 0.6,
    }),
    svg("line", {
      x1: cx - r * 0.55, y1: cy - r, x2: cx, y2: cy + r * 1.1,
      stroke: OUTLINE, "stroke-width": 0.8, opacity: 0.6,
    }),
    svg("line", {
      x1: cx + r * 0.55, y1: cy - r, x2: cx, y2: cy + r * 1.1,
      stroke: OUTLINE, "stroke-width": 0.8, opacity: 0.6,
    }),
  );
}

export function buildScene(gems: SceneGem[], buyers: string[]): SVGElement {
  const root = svg("svg", {
    viewBox: `0 0 ${W} ${H}`,
    class: "scene",
    role: "img",
    "aria-label": `A miner sorting ${gems.length} gems for ${buyers.length} buyers`,
  });

  // Cave ceiling with stalactites, and the floor.
  let ceiling = `M0,0 L${W},0 L${W},14`;
  for (let x = W; x > 0; x -= 40) {
    const depth = 10 + ((x * 7) % 23);
    ceiling += ` L${x - 12},14 L${x - 20},${14 + depth} L${x - 28},14`;
  }
  ceiling += " L0,14 Z";
  root.appendChild(svg("path", { d: ceiling, fill: "#2a1f17" }));
  root.appendChild(svg("rect", { x: 0, y: GROUND, width: W, height: H - GROUND, fill: "#2a1f17" }));
  root.appendChild(svg("line", { x1: 0, y1: GROUND, x2: W, y2: GROUND, stroke: "#5b4634", "stroke-width": 2 }));

  // Lamp glow over the table.
  root.appendChild(svg("circle", { cx: 150, cy: 90, r: 90, fill: "url(#glow)" }));
  root.prepend(
    svg(
      "defs",
      {},
      svg(
        "radialGradient",
        { id: "glow" },
        svg("stop", { offset: "0%", "stop-color": "#ffd98a", "stop-opacity": 0.35 }),
        svg("stop", { offset: "100%", "stop-color": "#ffd98a", "stop-opacity": 0 }),
      ),
    ),
  );

  // Sorting table.
  const tableL = 120;
  const tableR = 290;
  const tableTop = 118;
  root.appendChild(svg("rect", { x: tableL, y: tableTop, width: tableR - tableL, height: 8, rx: 2, fill: "#9b6b3a", stroke: OUTLINE, "stroke-width": 1.5 }));
  root.appendChild(svg("line", { x1: tableL + 10, y1: tableTop + 8, x2: tableL + 10, y2: GROUND, stroke: OUTLINE, "stroke-width": 3 }));
  root.appendChild(svg("line", { x1: tableR - 10, y1: tableTop + 8, x2: tableR - 10, y2: GROUND, stroke: OUTLINE, "stroke-width": 3 }));

  // Gems on the table (at most 8 drawn; the list below shows them all).
  const shown = gems.slice(0, 8);
  const step = (tableR - tableL - 30) / Math.max(1, shown.length);
  shown.forEach((g, i) => {
    const gem = gemShape(tableL + 22 + i * step + step / 2 - 8, tableTop - 11, 8, gemColor(g.sensitivity));
    gem.setAttribute("class", "gem");
    gem.setAttribute("style", `animation-delay:${(i * 0.25).toFixed(2)}s`);
    root.appendChild(gem);
  });
  if (shown.length === 0) {
    root.appendChild(svg("text", { x: (tableL + tableR) / 2, y: tableTop - 8, class: "scene-note" }, "nothing dug up yet"));
  }

  root.appendChild(miner(80));

  // Buyers, with trails from the table to each one.
  const people = buyers.slice(0, 4);
  if (people.length === 0) {
    root.appendChild(svg("text", { x: 480, y: 110, class: "scene-note" }, "no buyers: no trackers seen here"));
  }
  const left = 360;
  const span = W - left - 40;
  people.forEach((name, i) => {
    const x = left + (span / Math.max(1, people.length - 1 || 1)) * (people.length === 1 ? 0.5 : i);
    root.appendChild(
      svg("path", {
        d: `M${tableR - 4},${tableTop - 6} Q${(tableR + x) / 2},${50 + i * 12} ${x - 14},${GROUND - 38}`,
        class: "trail",
        style: `animation-delay:${(i * 0.4).toFixed(1)}s`,
      }),
    );
    root.appendChild(buyer(x, name));
  });

  return root;
}

/** The miner from the sketch: hard hat with lamp, pickaxe swinging at the table. */
function miner(x: number): SVGElement {
  const body = svg("g", { class: "miner" });
  const y = GROUND;
  body.appendChild(svg("line", { x1: x - 5, y1: y - 26, x2: x - 8, y2: y, stroke: OUTLINE, "stroke-width": 3.5, "stroke-linecap": "round" }));
  body.appendChild(svg("line", { x1: x + 5, y1: y - 26, x2: x + 8, y2: y, stroke: OUTLINE, "stroke-width": 3.5, "stroke-linecap": "round" }));
  body.appendChild(svg("rect", { x: x - 12, y: y - 62, width: 24, height: 38, rx: 8, fill: "#6b7385", stroke: OUTLINE, "stroke-width": 1.5 }));
  // Head + helmet + lamp.
  body.appendChild(svg("circle", { cx: x, cy: y - 74, r: 12, fill: "#a9cdb4", stroke: OUTLINE, "stroke-width": 1.5 }));
  body.appendChild(svg("circle", { cx: x + 5, cy: y - 74, r: 2, fill: OUTLINE }));
  body.appendChild(svg("path", { d: `M${x - 3},${y - 68} Q${x + 3},${y - 64} ${x + 8},${y - 68}`, fill: "none", stroke: OUTLINE, "stroke-width": 1.3 }));
  body.appendChild(svg("path", { d: `M${x - 13},${y - 76} A13,13 0 0 1 ${x + 13},${y - 76} L${x + 17},${y - 76} L${x + 17},${y - 73} L${x - 13},${y - 73} Z`, fill: "#4b5263", stroke: OUTLINE, "stroke-width": 1.3 }));
  body.appendChild(svg("circle", { cx: x + 9, cy: y - 83, r: 3, fill: "#fff3b0", stroke: OUTLINE, "stroke-width": 1 }));
  // Clipboard in the other hand, as in the sketch.
  body.appendChild(svg("rect", { x: x - 26, y: y - 56, width: 12, height: 16, rx: 1.5, fill: "#f3e9d8", stroke: OUTLINE, "stroke-width": 1.2 }));
  // Arm + pick, swinging (animated by CSS around the shoulder).
  const arm = svg(
    "g",
    { class: "pick", style: `transform-origin:${x + 8}px ${y - 52}px` },
    svg("line", { x1: x + 8, y1: y - 52, x2: x + 24, y2: y - 40, stroke: "#6b7385", "stroke-width": 4.5, "stroke-linecap": "round" }),
    svg("line", { x1: x + 20, y1: y - 44, x2: x + 44, y2: y - 64, stroke: "#7c5326", "stroke-width": 3, "stroke-linecap": "round" }),
    svg("path", { d: `M${x + 36},${y - 74} Q${x + 48},${y - 66} ${x + 52},${y - 52}`, fill: "none", stroke: "#c9d2de", "stroke-width": 3.2, "stroke-linecap": "round" }),
  );
  body.appendChild(arm);
  return body;
}

/** A buyer in the shirt of a tracker company, waving a banknote. */
function buyer(x: number, name: string): SVGElement {
  const shirt = shirtFor(name);
  const y = GROUND;
  const g = svg("g", { class: "buyer" });
  g.appendChild(svg("line", { x1: x - 5, y1: y - 24, x2: x - 7, y2: y, stroke: OUTLINE, "stroke-width": 3, "stroke-linecap": "round" }));
  g.appendChild(svg("line", { x1: x + 5, y1: y - 24, x2: x + 7, y2: y, stroke: OUTLINE, "stroke-width": 3, "stroke-linecap": "round" }));
  g.appendChild(svg("ellipse", { cx: x, cy: y - 42, rx: 14, ry: 21, fill: shirt.body, stroke: OUTLINE, "stroke-width": 1.5 }));
  g.appendChild(svg("circle", { cx: x, cy: y - 42, r: 6, fill: shirt.badge }));
  g.appendChild(svg("text", { x, y: y - 39.5, class: "badge", fill: shirt.ink }, shirt.letter));
  // Arms out, banknote in each hand.
  g.appendChild(svg("line", { x1: x - 12, y1: y - 50, x2: x - 24, y2: y - 62, stroke: OUTLINE, "stroke-width": 2.2, "stroke-linecap": "round" }));
  g.appendChild(svg("line", { x1: x + 12, y1: y - 50, x2: x + 24, y2: y - 62, stroke: OUTLINE, "stroke-width": 2.2, "stroke-linecap": "round" }));
  for (const side of [1]) {
    const note = svg(
      "g",
      { class: "note" },
      svg("rect", { x: x + side * 28 - 7, y: y - 74, width: 14, height: 10, rx: 1.5, fill: "#9fd39a", stroke: OUTLINE, "stroke-width": 1 }),
      svg("text", { x: x + side * 28, y: y - 66.5, class: "cash" }, "$"),
    );
    g.appendChild(note);
  }
  // Head with glasses.
  g.appendChild(svg("circle", { cx: x, cy: y - 76, r: 11, fill: "#f1d3b5", stroke: OUTLINE, "stroke-width": 1.5 }));
  g.appendChild(svg("circle", { cx: x - 4, cy: y - 77, r: 3.2, fill: "#fff", stroke: OUTLINE, "stroke-width": 1.2 }));
  g.appendChild(svg("circle", { cx: x + 4, cy: y - 77, r: 3.2, fill: "#fff", stroke: OUTLINE, "stroke-width": 1.2 }));
  g.appendChild(svg("text", { x, y: y - 96, class: "buyer-name" }, name.toUpperCase()));
  return g;
}
