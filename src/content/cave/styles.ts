// Cave of the Data — styles, scoped to the cave's own Shadow DOM.

export const CAVE_CSS = `
:host { all: initial; }
* { box-sizing: border-box; }

/* --- the entrance in the left edge of the page --------------------------- */
.entrance {
  position: fixed;
  left: 0;
  top: 58%;
  width: 66px;
  height: 66px;
  padding: 0;
  border: 0;
  background: none;
  cursor: default;
  pointer-events: none;
  /* Hidden in the page edge until the miners come out of it. */
  transform: translateX(-90px);
  transition: transform .45s cubic-bezier(.2,1.4,.4,1);
  filter: drop-shadow(0 3px 5px rgba(0,0,0,.35));
}
.entrance.shown { transform: translateX(0); }
.entrance.ready { pointer-events: auto; cursor: pointer; animation: invite 2.6s ease-in-out 0.6s 3; }
.entrance.ready:hover, .entrance.ready:focus-visible, .entrance.active { transform: translateX(0) scale(1.08); animation: none; }
.entrance.bump svg { animation: bump .35s ease; }
@keyframes bump { 0% { transform: none; } 30% { transform: scale(1.1, .92); } 60% { transform: scale(.95, 1.05); } 100% { transform: none; } }
@keyframes invite { 0%, 80%, 100% { transform: translateX(0); } 85% { transform: translateX(0) rotate(-6deg); } 90% { transform: translateX(0) rotate(5deg); } 95% { transform: translateX(0) rotate(-3deg); } }
.entrance:focus-visible { outline: 3px solid #ffd84d; outline-offset: 2px; border-radius: 8px; }
.entrance svg { width: 100%; height: 100%; display: block; }
.counter {
  position: absolute;
  right: 0;
  top: 0;
  min-width: 20px;
  height: 20px;
  padding: 0 5px;
  border-radius: 10px;
  background: #ff4f8b;
  color: #fff;
  font: 700 12px/20px system-ui, -apple-system, "Segoe UI", sans-serif;
  text-align: center;
  border: 2px solid #2a1f17;
}
.counter[hidden] { display: none; }
.glint { animation: glint 2.4s ease-in-out infinite; }
.glint.g2 { animation-delay: .8s; }
.glint.g3 { animation-delay: 1.6s; }
@keyframes glint { 0%, 100% { opacity: .25; } 50% { opacity: 1; } }

/* --- the underground panel ---------------------------------------------- */
.sheet {
  position: fixed;
  left: 50%;
  bottom: 0;
  width: min(720px, calc(100vw - 24px));
  max-height: 80vh;
  overflow: auto;
  transform: translate(-50%, 104%);
  transition: transform .5s cubic-bezier(.2,.8,.2,1);
  pointer-events: auto;
  color: #f3e9d8;
  font: 14px/1.45 system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  border-radius: 20px 20px 0 0;
  border: 3px solid #2a1f17;
  border-bottom: 0;
  box-shadow: 0 -12px 40px rgba(0,0,0,.45);
  background:
    radial-gradient(circle at 12% 30%, rgba(255,255,255,.05) 0 2px, transparent 3px) 0 0 / 46px 46px,
    radial-gradient(circle at 70% 60%, rgba(0,0,0,.25) 0 3px, transparent 4px) 0 0 / 58px 58px,
    linear-gradient(#4a3a2c, #2b211a 40%, #1c1511);
}
.sheet.open { transform: translate(-50%, 0); }

header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px 6px;
}
h2 { margin: 0; font-size: 20px; letter-spacing: .3px; color: #ffd98a; }
.sub { margin: 2px 0 0; color: #cdbba3; font-size: 13px; }
.close {
  flex: none;
  border: 2px solid #ffd98a;
  background: transparent;
  color: #ffd98a;
  border-radius: 999px;
  padding: 6px 12px;
  font: 600 13px system-ui, sans-serif;
  cursor: pointer;
}
.close:hover, .close:focus-visible { background: #ffd98a; color: #2a1f17; outline: none; }

.body { padding: 0 20px 18px; }
.scene { width: 100%; height: auto; display: block; margin: 4px 0 10px; border-radius: 12px; background: #1a130e; }
.scene-note { fill: #a8957f; font: italic 11px system-ui, sans-serif; text-anchor: middle; }
.buyer-name { fill: #ffd98a; font: 700 9px system-ui, sans-serif; text-anchor: middle; letter-spacing: .5px; }
.badge { font: 700 8px system-ui, sans-serif; text-anchor: middle; }
.cash { fill: #1d4d1a; font: 700 8px system-ui, sans-serif; text-anchor: middle; }
.gem { animation: bob 2.2s ease-in-out infinite; }
@keyframes bob { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-2px); } }
.pick { animation: swing 1.1s ease-in infinite; }
@keyframes swing { 0%, 100% { transform: rotate(-18deg); } 55% { transform: rotate(24deg); } 70% { transform: rotate(20deg); } }
.note { animation: wave 1.6s ease-in-out infinite; }
@keyframes wave { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }
.trail {
  fill: none;
  stroke: #ffd98a;
  stroke-width: 2;
  stroke-dasharray: 5 7;
  opacity: .7;
  animation: flow 1.2s linear infinite;
}
@keyframes flow { to { stroke-dashoffset: -24; } }

.row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin: 8px 0 0;
}
h3 {
  margin: 0 6px 0 0;
  min-width: 64px;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: .8px;
  color: #ffd98a;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 10px 4px 6px;
  border-radius: 999px;
  background: rgba(0,0,0,.35);
  font-size: 13px;
  line-height: 1.2;
}
.gem-icon { width: 18px; height: 18px; flex: none; }
.buyer-chip { border: 2px solid var(--shirt, #6b7385); }
.buyer-chip small { color: #cdbba3; font-size: 11.5px; }
.dot {
  width: 18px;
  height: 18px;
  flex: none;
  border-radius: 50%;
  font: 700 10px/18px system-ui, sans-serif;
  text-align: center;
}
.muted { color: #b9a68e; font-size: 12.5px; font-style: italic; }

@media (prefers-reduced-motion: reduce) {
  .sheet, .entrance { transition: none; }
  .entrance.ready, .entrance.bump svg { animation: none; }
  .gem, .pick, .note, .trail, .glint { animation: none; }
}
`;
