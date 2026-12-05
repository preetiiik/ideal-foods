import { Link } from "react-router-dom";
import { PRODUCT_LINES, type Product } from "@/data/products";
import PickleJar from "./PickleJar";
import SyrupPour from "./SyrupPour";

/**
 * Blend a hex colour toward white to get a soft pastel tint.
 * amount 0 = original colour, 1 = pure white.
 */
function pastel(hex: string, amount = 0.62): string {
  const n = hex.replace("#", "");
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * amount);
  return `rgb(${mix(r)}, ${mix(g)}, ${mix(b)})`;
}

/**
 * One product card: the bottle floats over a pastel ARCH panel that never
 * stops moving — the arch breathes, a shimmer sweeps across it and tiny
 * sparkles pulse around it.
 */
function ProductCard({
  p,
  suffix,
  detailBase,
  idx,
}: {
  p: Product;
  suffix: string;
  detailBase: string;
  idx: number;
}) {
  return (
    <Link
      to={`${detailBase}/${p.slug}`}
      className="syrup-trigger group flex flex-col items-center text-center"
      style={{ textDecoration: "none" }}
      aria-label={`IDEAL ${p.name} ${suffix} — view details`}
    >
      {/* Arch panel + bottle */}
      <div
        className="relative flex w-full shrink-0 items-center justify-center"
        style={{ aspectRatio: "1 / 1.12" }}
      >
        {/* Pastel arch (stadium) panel — breathes forever */}
        <span
          aria-hidden
          className="arch-breathe absolute left-1/2 top-1/2"
          style={{
            width: detailBase === "/pickle" ? "94%" : "70%",
            height: detailBase === "/pickle" ? "100%" : "84%",
            borderRadius: 999,
            overflow: "hidden",
            background: `linear-gradient(180deg, ${pastel(p.cardBg ?? p.bg, 0.42)} 0%, ${pastel(p.cardBg ?? p.bg, 0.68)} 100%)`,
            boxShadow: "0 8px 20px rgba(64,42,30,0.08)",
          }}
        >
          {/* gloss sweep travelling across the arch */}
          <span
            aria-hidden
            className="arch-shimmer absolute"
            style={{
              top: "-20%",
              bottom: "-20%",
              left: "30%",
              width: "34%",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.8), transparent)",
            }}
          />
        </span>

        {/* Sparkles pulsing around the arch */}
        <span
          aria-hidden
          className="sparkle absolute rounded-full"
          style={{ left: "9%", top: "17%", width: 9, height: 9, backgroundColor: p.bg, animationDelay: "-0.8s" }}
        />
        <span
          aria-hidden
          className="sparkle absolute rounded-full"
          style={{ right: "11%", top: "45%", width: 7, height: 7, backgroundColor: p.panel, animationDelay: "-1.9s" }}
        />
        <span
          aria-hidden
          className="sparkle absolute rounded-full"
          style={{ left: "15%", bottom: "11%", width: 8, height: 8, backgroundColor: p.bg, animationDelay: "-2.6s" }}
        />

        {/* Bottle — bobs forever, each card on its own rhythm */}
        {detailBase === "/pickle" ? (
          <PickleJar product={p} className="absolute z-10" style={{ height: p.unmaskedJar ? "106.72%" : "92%", width: p.unmaskedJar ? "88.16%" : "76%", overflow: "visible", filter: "drop-shadow(0 18px 24px rgba(0,0,0,0.28))" }} />
        ) : <SyrupPour product={p} />}
      </div>

      <p
        className="mt-1 flex min-h-[3rem] items-center justify-center"
        style={{ fontFamily: "'Fraunces', serif", fontWeight: 700, fontSize: 15, lineHeight: 1.3, textTransform: "uppercase", color: "#2E1F14" }}
      >
        {p.name}{p.omitSuffix ? "" : ` ${suffix}`}
      </p>
      <span
        className="mt-2 inline-flex min-h-10 min-w-32 items-center justify-center rounded-full px-5 text-xs font-bold uppercase tracking-wider transition-transform group-hover:-translate-y-0.5"
        style={{ backgroundColor: pastel(p.bg, 0.62), color: "#2E1F14" }}
      >
        View details
      </span>
    </Link>
  );
}

/** Row of animated arch cards for one line (used on Home + Gallery). */
export default function ProductGrid({ lineKey }: { lineKey: "syrups" | "pickles" }) {
  const line = PRODUCT_LINES.find((l) => l.key === lineKey);
  if (!line) return null;

  const premium = line.items.filter((p) => p.premium);
  const classics = line.items.filter((p) => !p.premium);
  const cards = (items: Product[]) => (
    <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-12 sm:gap-x-10 lg:grid-cols-4">
      {items.map((p, i) => (
        <ProductCard key={p.slug} p={p} suffix={line.suffix} detailBase={line.detailBase} idx={i} />
      ))}
    </div>
  );
  return (
    <div className="mt-6">
      {premium.length > 0 && (
        <section className="rounded-3xl border border-[#B98A36]/40 bg-[#FFF8E8]/80 px-4 pb-8 pt-12 sm:px-8 sm:pt-14" aria-label="Premium syrup collection">
          <p className="text-center text-xs font-bold uppercase tracking-[0.24em] text-[#8A601C]">Our finest pours</p>
          <h4 className="display-font mt-2 text-center text-3xl text-[#302316]">Premium Collection</h4>
          <p className="mt-3 text-center text-sm text-[#5C4636]">Four special syrups for moments of indulgence.</p>
          {cards(premium)}
        </section>
      )}
      {premium.length > 0 && <h4 className="display-font mt-12 text-2xl">Explore More Syrups</h4>}
      {cards(classics)}
    </div>
  );
}
