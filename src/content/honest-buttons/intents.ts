// Honest Buttons — what is this button for?
// -----------------------------------------------------------------------------
// Reads the button's own visible text (site text, never user input) and decides
// which kind of decision it stands for. Only buttons where you hand something
// over are relabelled; "Skip", "Cancel", "Reject" and the like are left alone.

export type Intent =
  | "cookies" // accept cookies / consent
  | "login" // sign in, log in
  | "signup" // create an account
  | "connect" // connect / link another account
  | "subscribe" // newsletter
  | "cart" // add to cart, buy, checkout
  | "submit"; // continue / next / submit in a form

/** Everything that can act as a button. */
export const CANDIDATES =
  'button, input[type="submit"], input[type="button"], [role="button"], a';

const SKIP = /\b(skip|cancel|back|close|no,? thanks|reject|decline|deny|later|ablehnen|abbrechen|zurück|überspringen)\b/i;
const COOKIE_WORD = /cookie|consent|tracking|datenschutz|privacy/i;
const ACCEPT = /\b(accept|allow|agree|consent|got it|ok|okay)\b|akzeptier|zustimm|einverstanden|erlauben/i;
const LOGIN = /\b(sign|log)[\s-]?in\b|anmelden|einloggen/i;
const SIGNUP = /\b(sign[\s-]?up|register|join)\b|create\s+(your\s+|an\s+|a\s+)?(free\s+)?account|registrier|konto erstellen/i;
const CONNECT = /\b(connect|link)\b|verbinden|verknüpfen/i;
const SUBSCRIBE = /subscribe|newsletter|abonnier/i;
const CART = /add to (cart|bag|basket)|warenkorb|\bbuy\b|kaufen|checkout|check out|place order|bestellen/i;
const SUBMIT = /\b(continue|next|submit|send|save|finish|done|confirm|start)\b|weiter|absenden|speichern|fertig/i;

/** The visible text of a button, tidied up. */
export function buttonText(el: HTMLElement): string {
  const raw =
    el instanceof HTMLInputElement
      ? el.value
      : el.innerText || el.getAttribute("aria-label") || el.title || "";
  return raw.replace(/\s+/g, " ").trim().slice(0, 80);
}

/** Which decision this button stands for, or null to leave it alone. */
export function intentOf(el: HTMLElement, text: string): Intent | null {
  if (!text || SKIP.test(text)) return null;

  if (ACCEPT.test(text) && (COOKIE_WORD.test(text) || COOKIE_WORD.test(contextOf(el)))) return "cookies";
  if (LOGIN.test(text)) return "login";
  if (SIGNUP.test(text)) return "signup";
  if (SUBSCRIBE.test(text)) return "subscribe";
  if (CART.test(text)) return "cart";
  if (CONNECT.test(text)) return "connect";

  // A plain "Continue" only counts when it really sends a form (not for links).
  const isButton = el instanceof HTMLButtonElement || el instanceof HTMLInputElement;
  if (isButton && (formOf(el) !== null || SUBMIT.test(text))) return "submit";
  return null;
}

/** The form a button belongs to, if any. */
export function formOf(el: HTMLElement): HTMLFormElement | null {
  if (el instanceof HTMLButtonElement || el instanceof HTMLInputElement) {
    if (el.form) return el.form;
  }
  return el.closest("form");
}

/** Text around the button (a cookie banner says "cookie" somewhere near it). */
function contextOf(el: HTMLElement): string {
  const box = el.closest('[role="dialog"], dialog, aside, form, section, [class*="cookie" i], [id*="cookie" i]');
  const text = (box ?? el.parentElement?.parentElement ?? el).textContent ?? "";
  return text.slice(0, 1500);
}
