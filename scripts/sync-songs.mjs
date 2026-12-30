// Rebuilds data/songs.js from the song library in the Setlist Stage app.
// Run by .github/workflows/sync-songs.yml; safe to run by hand: `node scripts/sync-songs.mjs`.
import { readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const API = "https://bovujlijcemlkbncflkv.supabase.co/rest/v1/rpc/public_repertoire";
const KEY = "sb_publishable_QSiLy3W32RjMSKTIbJ_ZjQ_uMJII3_n"; // public key, same one the app uses
const TOKEN = process.env.REPERTOIRE_TOKEN; // the request-page token (already public on the QR code)
const FILE = new URL("../data/songs.js", import.meta.url);

// Signature shows in the app -> style tags on the Songs page
const STYLES = {
  "Women of Country": "country",
  "Americana & Country Roads": "americana",
  "Piano Bar Classics": "piano-bar",
  "Songs Everyone Knows": "sing-along",
  "Home for the Holidays": "holiday",
  "Worship": "worship",
  "90's Acoustic Rewind": "90s-rewind",
};

const res = await fetch(API, {
  method: "POST",
  headers: { apikey: KEY, "Content-Type": "application/json" },
  body: JSON.stringify({ p_token: TOKEN }),
});
if (!res.ok) throw new Error(`Song library request failed: ${res.status} ${await res.text()}`);
const library = await res.json();
// Never wipe the site's list because of a bad answer: a real library has hundreds of songs.
if (!Array.isArray(library) || library.length < 50) {
  console.log(`Got ${Array.isArray(library) ? library.length : "no"} songs; leaving data/songs.js as it is.`);
  process.exit(0);
}

const before = readFileSync(FILE, "utf8");
const require = createRequire(import.meta.url);
const current = require(FILE.pathname);
// Decades aren't stored in the app, so keep the ones already on the site and work out new ones.
const decades = new Map(current.map((s) => [s.title.toLowerCase(), s.decade]));

function decadeOf(s, artist) {
  const kept = decades.get(s.title.trim().toLowerCase());
  if (kept) return kept;
  if (s.year) {
    if (s.year < 1970) return "50s & 60s";
    if (s.year < 2000) return `${String(s.year).slice(2, 3)}0s`;
    return `${Math.floor(s.year / 10) * 10}s`;
  }
  return artist === "Original" ? "Originals" : "Timeless";
}

const songs = library
  .map((s) => {
    const artist = (s.artist || "").trim() || "Misc";
    const tags = [...new Set((s.shows || []).map((n) => STYLES[n]).filter(Boolean))].sort();
    if (artist === "Original") tags.push("original");
    if (artist === "Traditional Hymn" && !tags.includes("worship")) tags.push("worship");
    if (artist === "Traditional Christmas" && !tags.includes("holiday")) tags.push("holiday");
    const instrument = s.instrument === "piano" ? "piano" : s.instrument === "electric" ? "electric-guitar" : "acoustic-guitar";
    return { title: s.title.trim(), artist, instruments: [instrument], decade: decadeOf(s, artist), tags, status: "solo-ready" };
  })
  .sort((a, b) => a.title.localeCompare(b.title, "en", { sensitivity: "base" }) || a.artist.localeCompare(b.artist));

const after =
  "// Song repertoire data for Devin Frank Live\n" +
  "// Mirrors the song library in the Setlist Stage app (stage.achangeofplansmusic.com).\n" +
  "// Rebuilt automatically by .github/workflows/sync-songs.yml: change songs in the app, not here.\n\n" +
  "const songs = " + JSON.stringify(songs, null, 2) + ";\n\n" +
  "// Export for use in HTML\nif (typeof module !== 'undefined' && module.exports) {\n  module.exports = songs;\n}\n";

if (after === before) console.log(`No changes (${songs.length} songs).`);
else {
  writeFileSync(FILE, after);
  console.log(`Updated data/songs.js: ${songs.length} songs.`);
}
