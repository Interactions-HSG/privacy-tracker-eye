// Cave of the Data — where the miners take what they dug up.
// -----------------------------------------------------------------------------
// Idea 1 of our assignment. The miners show that something is *taken*; the
// cave shows *where it goes*. Nothing is on the page at first. When you type
// into a field, a cave opens in the left edge of the page, the data miners come
// out of it, mine the field, and run back into it with their baskets. Only
// once they are back inside can the cave be clicked. Clicking it opens an
// underground view (sketch 1): a miner sorting one gem per field you filled
// in, the buyers waiting across the cave (one per tracker company actually seen
// on this page), and two short rows of chips: what was dug up (field labels,
// never what you typed) and who is buying (with a short phrase for its kind of
// tracker — a general description, not an observation; see the report).
//
// The cave keeps its own list of the fields filled in (from the field watcher
// in this page), so it works even when the background sends no details; the
// tracker details come from the tab's signals when they are there.
//
// PRIVACY: everything shown comes from the tab's signals (labels, kinds,
// lengths). The cave reads no field values and sends nothing anywhere.
//
// Like the eye and the miners, the cave lives in its own Shadow DOM host, so
// the page cannot style it. Only the entrance and the open panel take clicks.

import type {
  DisclosedField,
  DisclosureKind,
  IntensityResult,
  TabSignals,
  TrackerCategory,
} from "../../shared/types";
import { KIND_SENSITIVITY } from "../fields";
import type { MinerHome } from "../miners/miners";
import { shirtFor } from "../miners/shirts";
import { buildScene, gemColor, gemShape, svg } from "./scene";
import { CAVE_CSS } from "./styles";
import { mainCategory, SHORT_USE } from "./uses";

const ROOT_ID = "tracker-eye-cave";
/** Size of the entrance and its place in the left edge (keep in step with styles.ts). */
const ENTRANCE_PX = 66;
const ENTRANCE_TOP = 0.58;
/** Buyers shown as chips before "+ N more". */
const MAX_BUYERS = 4;

/** One tracker company seen on the page, as the cave presents it. */
export interface Buyer {
  name: string;
  categories: TrackerCategory[];
  requests: number;
  domains: string[];
}

/** Group the detected tracker domains by company, busiest first. */
export function buyersOf(signals: TabSignals): Buyer[] {
  const byOrg = new Map<string, Buyer>();
  for (const hit of Object.values(signals.trackerDomains)) {
    let buyer = byOrg.get(hit.organization);
    if (!buyer) {
      buyer = {
        name: hit.organization,
        categories: [],
        requests: signals.organizationRequests[hit.organization] ?? 0,
        domains: [],
      };
      byOrg.set(hit.organization, buyer);
    }
    if (!buyer.categories.includes(hit.category)) buyer.categories.push(hit.category);
    buyer.domains.push(hit.domain);
  }
  return [...byOrg.values()].sort((a, b) => b.requests - a.requests || a.name.localeCompare(b.name));
}

export class DataCave {
  private root: HTMLElement | null = null;
  private entrance: HTMLButtonElement | null = null;
  private counter: HTMLElement | null = null;
  private sheet: HTMLElement | null = null;
  private body: HTMLElement | null = null;
  private open = false;
  private signals: TabSignals | null = null;
  private result: IntensityResult | null = null;
  /** Fields filled in on this page, as reported by the field watcher here. */
  private readonly fields = new Map<string, DisclosedField>();
  /** What the open panel currently shows, so it is only rebuilt on change. */
  private shownKey = "";
  /** The cave has opened in the page edge (the miners came out of it). */
  private shown = false;
  /** The miners are back inside: the cave can now be entered. */
  private ready = false;
  /** Miners out of the cave right now. */
  private out = 0;

  /** The cave as the miners' home: they come out of its mouth and go back in. */
  readonly home: MinerHome = {
    point: () => {
      if (!this.root) return null;
      const top = Math.round(window.innerHeight * ENTRANCE_TOP);
      // Centre of the dark mouth, on its floor.
      return { x: ENTRANCE_PX / 2, y: top + ENTRANCE_PX - 5 };
    },
    onDeparture: () => {
      this.out += 1;
      this.show();
    },
    onArrival: () => {
      this.out = Math.max(0, this.out - 1);
      this.bump();
      if (this.out === 0) this.makeReady();
    },
  };

  /**
   * Called with every intensity update from the background.
   * @param viaMiners the miners are on and will bring the data down; otherwise
   *   the cave opens by itself once a field has been filled in.
   */
  update(
    enabled: boolean,
    signals: TabSignals | undefined,
    result: IntensityResult,
    viaMiners: boolean,
  ): void {
    if (!enabled) {
      this.destroy();
      return;
    }
    this.signals = signals ?? null;
    this.result = result;
    this.mount();
    const fields = this.fieldList();
    if (this.counter) {
      this.counter.textContent = String(fields.length);
      this.counter.hidden = fields.length === 0 || !this.ready;
    }
    if (!viaMiners && fields.length > 0 && !this.ready) {
      this.show();
      this.makeReady();
    }
    if (this.open) this.render();
  }

  /** The field watcher in this page saw a field being filled in. */
  recordField(kind: DisclosureKind, label: string, chars: number): void {
    this.fields.set(`${kind}:${label}`, { kind, label, chars, t: Date.now() });
    if (this.counter && this.ready) {
      const n = this.fieldList().length;
      this.counter.textContent = String(n);
      this.counter.hidden = n === 0;
    }
    if (this.open) this.render();
  }

  /** Fields from this page's watcher, plus any the background knows about. */
  private fieldList(): DisclosedField[] {
    const all = new Map(this.fields);
    for (const [key, f] of Object.entries(this.signals?.disclosures ?? {})) {
      if (!all.has(key)) all.set(key, f);
    }
    return [...all.values()].filter((f) => f.chars > 0).sort((a, b) => a.t - b.t);
  }

  private show(): void {
    if (this.shown || !this.entrance) return;
    this.shown = true;
    this.entrance.classList.add("shown");
  }

  private makeReady(): void {
    if (!this.entrance) return;
    this.show();
    this.ready = true;
    this.entrance.classList.add("ready");
    this.entrance.disabled = false;
    this.entrance.setAttribute("aria-hidden", "false");
    if (this.counter) {
      const n = this.fieldList().length;
      this.counter.textContent = String(n);
      this.counter.hidden = n === 0;
    }
  }

  /** A little shake as a miner disappears inside with its load. */
  private bump(): void {
    const e = this.entrance;
    if (!e) return;
    e.classList.remove("bump");
    void e.offsetWidth; // restart the animation
    e.classList.add("bump");
  }

  /** Remove everything (feature switched off). */
  destroy(): void {
    document.removeEventListener("keydown", this.onKey, true);
    this.root?.remove();
    this.root = null;
    this.entrance = null;
    this.counter = null;
    this.sheet = null;
    this.body = null;
    this.open = false;
    this.shownKey = "";
    this.shown = false;
    this.ready = false;
    this.out = 0;
  }

  // --- DOM -------------------------------------------------------------------
  private mount(): void {
    if (this.root?.isConnected) return;
    this.root?.remove();

    const root = document.createElement("div");
    root.id = ROOT_ID;
    Object.assign(root.style, {
      position: "fixed",
      left: "0",
      top: "0",
      width: "0",
      height: "0",
      zIndex: "2147483645", // under the miners and the eye
      pointerEvents: "none",
    });
    const shadow = root.attachShadow({ mode: "open" });
    const style = document.createElement("style");
    style.textContent = CAVE_CSS;
    shadow.appendChild(style);

    // The entrance in the left edge of the page.
    const entrance = document.createElement("button");
    entrance.type = "button";
    entrance.className = "entrance";
    entrance.title = "Cave of the Data: where does what I typed go?";
    entrance.setAttribute("aria-label", "Open the Cave of the Data");
    // Not there until the miners come out, not clickable until they are back.
    entrance.disabled = true;
    entrance.setAttribute("aria-hidden", "true");
    entrance.appendChild(caveMouth());
    const counter = document.createElement("span");
    counter.className = "counter";
    counter.hidden = true;
    entrance.appendChild(counter);
    entrance.addEventListener("click", () => {
      if (this.ready) this.toggle(!this.open);
    });
    shadow.appendChild(entrance);

    // The underground panel.
    const sheet = document.createElement("section");
    sheet.className = "sheet";
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-label", "Cave of the Data");
    const head = document.createElement("header");
    const title = document.createElement("div");
    const h = document.createElement("h2");
    h.textContent = "Cave of the Data";
    const sub = document.createElement("p");
    sub.className = "sub";
    sub.textContent = "What the miners dug up here, and who's buying.";
    title.append(h, sub);
    const close = document.createElement("button");
    close.type = "button";
    close.className = "close";
    close.textContent = "▲ Back up";
    close.addEventListener("click", () => this.toggle(false));
    head.append(title, close);
    const body = document.createElement("div");
    body.className = "body";
    sheet.append(head, body);
    shadow.appendChild(sheet);

    (document.documentElement || document.body).appendChild(root);
    this.root = root;
    this.entrance = entrance;
    this.counter = counter;
    this.sheet = sheet;
    this.body = body;
  }

  private toggle(open: boolean): void {
    if (!this.sheet || !this.entrance) return;
    this.open = open;
    this.sheet.classList.toggle("open", open);
    this.entrance.classList.toggle("active", open);
    if (open) {
      this.shownKey = "";
      this.render();
      document.addEventListener("keydown", this.onKey, true);
    } else {
      document.removeEventListener("keydown", this.onKey, true);
    }
  }

  private readonly onKey = (e: KeyboardEvent): void => {
    if (e.key === "Escape") this.toggle(false);
  };

  // --- content ---------------------------------------------------------------
  private render(): void {
    const signals = this.signals;
    const body = this.body;
    if (!body || !this.sheet) return;

    const fields = this.fieldList();
    const buyers = signals && Object.keys(signals.trackerDomains).length > 0
      ? buyersOf(signals)
      : namesOnly(this.result);
    const domain = signals?.pageDomain || location.hostname;
    const key = JSON.stringify([domain, fields.map((f) => [f.label, f.kind, f.chars]), buyers]);
    if (key === this.shownKey) return;
    this.shownKey = key;

    body.replaceChildren();
    body.appendChild(
      buildScene(
        fields.map((f) => ({ sensitivity: KIND_SENSITIVITY[f.kind] })),
        buyers.map((b) => b.name),
      ),
    );
    body.appendChild(this.renderFields(fields));
    body.appendChild(this.renderBuyers(buyers));
  }

  /** One gem chip per field filled in on this page. */
  private renderFields(fields: DisclosedField[]): HTMLElement {
    const row = chipRow("Dug up");
    if (fields.length === 0) {
      row.appendChild(muted("nothing yet"));
      return row;
    }
    for (const f of fields) {
      const chip = document.createElement("span");
      chip.className = "chip gem-chip";
      const icon = svg("svg", { viewBox: "0 0 24 24", class: "gem-icon", "aria-hidden": "true" });
      icon.appendChild(gemShape(12, 11, 8, gemColor(KIND_SENSITIVITY[f.kind])));
      chip.append(icon, short(f.label || f.kind)); // site text, as a text node
      row.appendChild(chip);
    }
    return row;
  }

  /** One chip per tracker company, in its shirt colour, with a short phrase. */
  private renderBuyers(buyers: Buyer[]): HTMLElement {
    const row = chipRow("Buyers");
    if (buyers.length === 0) {
      row.appendChild(muted("nobody, no trackers here"));
      return row;
    }
    for (const b of buyers.slice(0, MAX_BUYERS)) {
      const shirt = shirtFor(b.name);
      const chip = document.createElement("span");
      chip.className = "chip buyer-chip";
      chip.style.setProperty("--shirt", shirt.body);
      const badge = document.createElement("span");
      badge.className = "dot";
      badge.style.background = shirt.badge;
      badge.style.color = shirt.ink;
      badge.textContent = shirt.letter;
      const name = document.createElement("b");
      name.textContent = b.name;
      chip.append(badge, name);
      const main = mainCategory(b.categories);
      if (main) {
        const use = document.createElement("small");
        use.textContent = SHORT_USE[main];
        chip.appendChild(use);
      }
      row.appendChild(chip);
    }
    if (buyers.length > MAX_BUYERS) row.appendChild(muted(`+ ${buyers.length - MAX_BUYERS} more`));
    return row;
  }
}

// --- helpers -----------------------------------------------------------------
/** Without the background's details: the watching companies by name only. */
function namesOnly(result: IntensityResult | null): Buyer[] {
  return (result?.topOrganizations ?? []).map((name) => ({ name, categories: [], requests: 0, domains: [] }));
}

/** A labelled row of chips. */
function chipRow(label: string): HTMLElement {
  const row = document.createElement("div");
  row.className = "row";
  const h = document.createElement("h3");
  h.textContent = label;
  row.appendChild(h);
  return row;
}

function short(text: string): string {
  const t = text.replace(/\s+/g, " ").trim();
  return t.length > 22 ? `${t.slice(0, 21)}…` : t;
}

function muted(text: string): HTMLElement {
  const p = document.createElement("span");
  p.className = "muted";
  p.textContent = text;
  return p;
}

/** The stone archway of the entrance (sketch 1, left edge of the page). */
function caveMouth(): SVGElement {
  const root = svg("svg", { viewBox: "0 0 64 64", "aria-hidden": "true" });
  root.appendChild(svg("path", { d: "M4,60 L4,30 A28,28 0 0 1 60,30 L60,60 Z", fill: "#7d6b5a", stroke: "#2a1f17", "stroke-width": 2 }));
  // Stones around the arch.
  for (let i = 0; i <= 8; i++) {
    const a = Math.PI + (i / 8) * Math.PI;
    const x = 32 + Math.cos(a) * 24;
    const y = 32 + Math.sin(a) * 24;
    root.appendChild(svg("ellipse", { cx: x.toFixed(1), cy: y.toFixed(1), rx: 6, ry: 4.5, fill: "#a8957f", stroke: "#2a1f17", "stroke-width": 1.2, transform: `rotate(${((a * 180) / Math.PI + 90).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})` }));
  }
  root.appendChild(svg("ellipse", { cx: 7, cy: 46, rx: 5, ry: 7, fill: "#a8957f", stroke: "#2a1f17", "stroke-width": 1.2 }));
  root.appendChild(svg("ellipse", { cx: 57, cy: 46, rx: 5, ry: 7, fill: "#a8957f", stroke: "#2a1f17", "stroke-width": 1.2 }));
  // The dark hole, with a glint of gems inside.
  root.appendChild(svg("path", { d: "M14,60 L14,34 A18,18 0 0 1 50,34 L50,60 Z", fill: "#120d09" }));
  root.appendChild(svg("circle", { cx: 26, cy: 50, r: 1.8, fill: "#ff9f43", class: "glint" }));
  root.appendChild(svg("circle", { cx: 37, cy: 44, r: 1.5, fill: "#7fd8ff", class: "glint g2" }));
  root.appendChild(svg("circle", { cx: 33, cy: 55, r: 1.6, fill: "#ff4f8b", class: "glint g3" }));
  return root;
}
