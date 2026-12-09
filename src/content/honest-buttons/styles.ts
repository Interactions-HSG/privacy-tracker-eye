// Honest Buttons — styles.

/**
 * Put into the page for the relabelled button: the button keeps its own look
 * (on Nimbus Market: green), only its text turns red. Wrapping is allowed so the
 * longer label fits inside the button.
 */
export const PAGE_CSS = `
[data-tracker-eye-honest] {
  color: #e53935 !important;
  white-space: normal !important;
  height: auto !important;
}
`;

/** The "Where this goes" window, scoped to its own Shadow DOM. */

export const HONEST_CSS = `
:host { all: initial; }
* { box-sizing: border-box; }

.panel {
  position: fixed;
  left: 0;
  top: 0;
  width: 270px;
  padding: 0 14px 12px;
  pointer-events: none;
  overflow: hidden;
  color: #2b2118;
  background:
    repeating-linear-gradient(90deg, rgba(120,80,30,.05) 0 2px, transparent 2px 7px),
    #f1dfba;
  border: 2px solid #2b2118;
  border-radius: 6px;
  box-shadow: 0 10px 26px rgba(0,0,0,.35);
  font: 12.5px/1.35 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  opacity: 0;
  transform: rotate(.8deg) translateY(4px);
  transition: opacity .15s ease .1s, transform .2s ease .1s;
}
.panel.on { opacity: 1; transform: rotate(.8deg); }

.head {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 0 -14px 8px;
  padding: 6px 14px;
  background: #2b2118;
  color: #f1dfba;
  letter-spacing: .6px;
  text-transform: uppercase;
  font-size: 11px;
}
.head b { font-size: 14px; color: #ffd24d; }

.code { position: relative; margin-top: 2px; }
.stamp {
  position: absolute;
  right: 6px;
  top: -4px;
  max-width: 150px;
  padding: 3px 8px;
  border: 3px double #d32f2f;
  border-radius: 6px;
  background: #f6e7c8;
  color: #d32f2f;
  font: 800 13px/1.1 "Courier New", Courier, monospace;
  text-transform: uppercase;
  text-align: center;
  transform: rotate(-10deg);
  opacity: .9;
}
.stamp s { text-decoration-thickness: 2px; }

dl {
  display: grid;
  grid-template-columns: 52px 1fr;
  gap: 5px 8px;
  margin: 0 0 8px;
}
dt {
  font: 700 10px/1.6 "Courier New", Courier, monospace;
  text-transform: uppercase;
  color: #7a5a2c;
}
dd { margin: 0; }
dd.strong { font-weight: 700; }
.to { display: flex; flex-wrap: wrap; gap: 3px; }
.chip { padding: 0 6px; border-radius: 4px; font-weight: 700; font-size: 11.5px; }
.more { color: #7a5a2c; font-size: 11.5px; align-self: center; }

.barcode {
  height: 26px;
  margin: 2px 0 1px;
  background: repeating-linear-gradient(90deg,
    #2b2118 0 2px, transparent 2px 4px, #2b2118 4px 5px, transparent 5px 8px,
    #2b2118 8px 11px, transparent 11px 12px, #2b2118 12px 13px, transparent 13px 16px);
}

@media (prefers-reduced-motion: reduce) {
  .panel { transition: none; }
}
`;
