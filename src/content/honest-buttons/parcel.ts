// Honest Buttons — the jokes on the shipping label.
// -----------------------------------------------------------------------------
// The "Where this goes" window is a shipping label from "DPS – Data Parcel
// Service": your data is the parcel, the tracker companies on the page are the
// recipients. Everything in this file is our own humour, not a measurement.
// The facts on the label (which fields hold something, which companies were
// detected) come from honest-buttons.ts.

import type { Intent } from "./intents";

/** The red rubber stamp across the barcode. "~word~" is printed crossed out. */
export const STAMP: Record<Intent, string> = {
  cookies: "All you can track",
  login: "Identity confirmed",
  signup: "New ~customer~ product",
  connect: "Accounts merged",
  subscribe: "Inbox claimed",
  cart: "Wants detected",
  submit: "Handle with greed",
};

/** What is in the parcel when the form gives us nothing to list. */
export const CONTENTS: Record<Intent, string> = {
  cookies: "Permission to follow you around the internet (gift-wrapped)",
  login: "Proof that it's really you, still warm",
  signup: "A brand-new you, ready for profiling",
  connect: "The keys to another one of your accounts",
  subscribe: "An inbox with plenty of room",
  cart: "Your taste, your budget, your 2 a.m. cravings",
  submit: "Whatever this form is holding",
};
