// Builds the tailored pricing-guide PDF with pdf-lib (pure JS, no binaries).

import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { PRICING, engagementModels, effortFor } from "./pricing.mjs";
import {
  engagementOptions,
  focusOptions,
  sizeOptions,
  timelineOptions,
  labelFor,
} from "./validate.mjs";

const INK = rgb(0.086, 0.094, 0.114);
const INK2 = rgb(0.275, 0.294, 0.333);
const ACCENT = rgb(0.114, 0.294, 0.478);
const RULE = rgb(0.86, 0.855, 0.82);

// The standard PDF fonts only cover WinAnsi; swap anything else for "?" so
// a visitor's name in another script can't break generation.
const WIN_ANSI_EXTRA = "€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ";
export const pdfSafe = (s) =>
  [...String(s ?? "")]
    .map((ch) => {
      const c = ch.codePointAt(0);
      if (c === 10) return " ";
      if ((c >= 0x20 && c <= 0x7e) || (c >= 0xa0 && c <= 0xff) || WIN_ANSI_EXTRA.includes(ch)) return ch;
      return "?";
    })
    .join("");

export async function buildGuidePdf(req, now = new Date()) {
  const doc = await PDFDocument.create();
  doc.setTitle("Pricing guide | David Ansa");
  doc.setAuthor("David Ansa");
  doc.setSubject(`Indicative IAM pricing prepared for ${pdfSafe(req.c)}`);
  doc.setCreationDate(now);

  const serif = await doc.embedFont(StandardFonts.TimesRomanBold);
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const sansBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const W = 595.28, H = 841.89, M = 56; // A4, margins
  const width = W - 2 * M;
  let page = doc.addPage([W, H]);
  let y = H - M;

  const newPageIfNeeded = (needed) => {
    if (y - needed < M + 30) {
      page = doc.addPage([W, H]);
      y = H - M;
    }
  };

  const wrap = (text, font, size, maxWidth) => {
    const words = pdfSafe(text).split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    for (const w of words) {
      const next = line ? `${line} ${w}` : w;
      if (font.widthOfTextAtSize(next, size) > maxWidth && line) {
        lines.push(line);
        line = w;
      } else line = next;
    }
    if (line) lines.push(line);
    return lines;
  };

  const text = (t, { font = sans, size = 10.5, color = INK2, indent = 0, gap = 4, lh = 1.4 } = {}) => {
    const lines = wrap(t, font, size, width - indent);
    for (const l of lines) {
      newPageIfNeeded(size * lh);
      page.drawText(l, { x: M + indent, y: y - size, size, font, color });
      y -= size * lh;
    }
    y -= gap;
  };

  const heading = (t, size = 15) => {
    newPageIfNeeded(size * 3 + 70); // keep a heading with its first lines
    y -= 10;
    page.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 0.6, color: RULE });
    y -= 18;
    text(t, { font: serif, size, color: INK, gap: 6 });
  };

  // Header band
  page.drawRectangle({ x: 0, y: H - 8, width: W, height: 8, color: ACCENT });
  text("DAVIDANSA.COM", { font: sansBold, size: 8.5, color: INK2, gap: 18 });
  text("Pricing guide", { font: serif, size: 28, color: INK, gap: 6 });
  const dateStr = now.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const valid = new Date(now.getTime() + PRICING.validityDays * 86400000).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric",
  });
  text(`Prepared for ${req.n}, ${req.c}`, { size: 12, color: INK, gap: 2 });
  text(`${dateStr}. Indicative pricing, valid until ${valid}. All prices in GBP and exclude VAT.`, { size: 9.5, gap: 8 });

  heading("What you told me");
  const told = [
    ["How you'd like to engage", labelFor(engagementOptions, req.g)],
    ["Main focus", labelFor(focusOptions, req.f)],
    ["Organisation size", labelFor(sizeOptions, req.s)],
    ["When you'd want to start", labelFor(timelineOptions, req.t) || "Not given"],
  ];
  for (const [k, v] of told) text(`${k}: ${v}`, { gap: 1 });
  y -= 6;

  heading("Ways to work together");
  const models = engagementModels();
  const preferred = models.find((m) => m.key === req.g);
  const ordered = preferred ? [preferred, ...models.filter((m) => m !== preferred)] : models;
  for (const m of ordered) {
    const tag = m === preferred ? "  (your preference)" : "";
    text(`${m.title}${tag}`, { font: sansBold, size: 11, color: INK, gap: 1 });
    text(m.price, { font: sansBold, size: 10.5, color: ACCENT, gap: 2 });
    text(m.detail, { gap: m.lines ? 2 : 10 });
    if (m.lines) {
      for (const l of m.lines) text(`•  ${l}`, { indent: 10, gap: 1 });
      y -= 9;
    }
  }

  heading("A typical shape for this work");
  const effort = effortFor(req.f);
  text(effort.shape, { gap: 4 });
  if (effort.range) {
    text(`Typical effort: ${effort.range} at the day rate.`, { font: sansBold, color: INK, gap: 2 });
    if (req.s === "3000-10000" || req.s === "gt-10000") {
      text("Estates of your size usually sit towards the upper end of this range.", { gap: 2 });
    }
  }
  text("These ranges are a starting point. A short scoping call turns them into a firm proposal.", { gap: 8 });

  heading("Next steps");
  text("1.  Book a 30-minute call at davidansa.com/engage, or reply to the email this guide came with.", { gap: 2 });
  text("2.  I'll send a short written proposal with scope, timeline and a fixed price or day-rate estimate.", { gap: 2 });
  text("3.  Paperwork: your MSA, SOW and NDA, or mine. I'm incorporated, insured and BPSS cleared.", { gap: 8 });

  // Footer on every page
  for (const p of doc.getPages()) {
    p.drawText(
      pdfSafe("David Ansa  ·  Identity & access management  ·  davidansa.com  ·  Indicative only; not an offer."),
      { x: M, y: 30, size: 8, font: sans, color: INK2 },
    );
  }

  return doc.save();
}
