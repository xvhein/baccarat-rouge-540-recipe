// Baccarat Rouge 540 at Home — one original inspired-by DIY recipe, written as entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Inspired-by Baccarat Rouge 540, 15 ml eau de parfum at 15%: concentrate 2.25 ml — saffron infusion 10% 0.25 ml, jasmine absolute 10% 0.30 ml, amberwood 0.25 ml, fir balsam 0.20 ml, cedarwood 0.25 ml, sugar-cane 0.20 ml, ambroxan 10% 0.60 ml, oakmoss absolute 1% 0.20 ml (IFRA-limited; treemoss is a safer swap). No real ambergris — unavailable, so ambroxan carries the grey-amber note. Source: perfumery suppliers (Perfumer's Apprentice, Creating Perfume). Order: ambroxan, oakmoss, fir balsam first, then cedarwood and sugar-cane, then jasmine, saffron last; swirl 30 s. Add perfumer's alcohol to 15 ml (about 12.75 ml); shake 20 s. Macerate 3–4 weeks dark and cool, shake weekly. Spray 1–2 on pulse points; store upright dark below 25°C. Safety: patch-test inner elbow 24 h; alcohol is flammable — no flame or heat, ventilate; keep from eyes and children; stop if irritated. An original home approximation, not the commercial formula.";

const length = [...entry].length;
if (length < 1 || length > 1000) {
  throw new Error(`entry length ${length} is outside 1-1000 characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
