import baseClassic from "@/assets/base-classic.webp";
import baseCoconut from "@/assets/base-coconut.webp";
import basePitaya from "@/assets/base-pitaya.webp";
import banana from "@/assets/toppings/banana.webp";
import blueberry from "@/assets/toppings/blueberry.webp";
import granola from "@/assets/toppings/granola.webp";
import mango from "@/assets/toppings/mango.webp";
import nuts from "@/assets/toppings/nuts.webp";
import strawberry from "@/assets/toppings/strawberry.webp";
import {
  BASE_IDS,
  SIZES,
  TOPPING_IDS,
  type BaseId,
  type BowlConfig,
  type SauceId,
  type ToppingId,
} from "@/lib/menu";
import { cn } from "@/lib/utils";

export const BASE_IMAGES: Record<BaseId, string> = {
  classic: baseClassic,
  pitaya: basePitaya,
  coconut: baseCoconut,
};

export const TOPPING_IMAGES: Record<ToppingId, string> = {
  strawberries: strawberry,
  banana,
  blueberries: blueberry,
  mango,
  granola,
  nuts,
};

// Each topping fills its own wedge of the bowl. Values are percentages of the bowl's width.
const LAYOUT: Record<
  ToppingId,
  { angle: number; size: number; rings: { r: number; n: number; step: number }[] }
> = {
  strawberries: {
    angle: -150,
    size: 15,
    rings: [
      { r: 31, n: 3, step: 21 },
      { r: 17, n: 2, step: 30 },
    ],
  },
  banana: {
    angle: -90,
    size: 13.5,
    rings: [
      { r: 31.5, n: 3, step: 20 },
      { r: 18, n: 2, step: 28 },
    ],
  },
  blueberries: {
    angle: -30,
    size: 8.2,
    rings: [
      { r: 34.5, n: 5, step: 12 },
      { r: 26.5, n: 4, step: 14 },
      { r: 18.5, n: 3, step: 17 },
    ],
  },
  mango: {
    angle: 30,
    size: 10.5,
    rings: [
      { r: 33, n: 4, step: 15 },
      { r: 23, n: 3, step: 18 },
      { r: 14, n: 1, step: 0 },
    ],
  },
  granola: {
    angle: 90,
    size: 14.5,
    rings: [
      { r: 31, n: 3, step: 20 },
      { r: 18, n: 2, step: 28 },
    ],
  },
  nuts: {
    angle: 150,
    size: 15.5,
    rings: [
      { r: 30.5, n: 3, step: 21 },
      { r: 16.5, n: 1, step: 0 },
    ],
  },
};

// Stable pseudo-random number in [0, 1) so pieces look hand-placed but never jump around.
function jitter(seed: number): number {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function piecesFor(id: ToppingId, index: number) {
  const layout = LAYOUT[id];
  const pieces: { left: number; top: number; rot: number; size: number; delay: number }[] = [];
  let k = 0;
  for (const ring of layout.rings) {
    for (let i = 0; i < ring.n; i++) {
      const seed = index * 37 + k * 11 + 1;
      const offset = (i - (ring.n - 1) / 2) * ring.step + (jitter(seed) - 0.5) * 5;
      const rad = ((layout.angle + offset) * Math.PI) / 180;
      const r = ring.r + (jitter(seed + 3) - 0.5) * 2.4;
      pieces.push({
        left: 50 + r * Math.cos(rad),
        top: 50 + r * Math.sin(rad),
        rot: Math.round(jitter(seed + 7) * 360),
        size: layout.size * (0.92 + jitter(seed + 5) * 0.16),
        delay: k * 45,
      });
      k++;
    }
  }
  return pieces;
}

const TOPPING_PIECES: Record<ToppingId, ReturnType<typeof piecesFor>> = {
  strawberries: piecesFor("strawberries", 0),
  banana: piecesFor("banana", 1),
  blueberries: piecesFor("blueberries", 2),
  mango: piecesFor("mango", 3),
  granola: piecesFor("granola", 4),
  nuts: piecesFor("nuts", 5),
};

// A wavy drizzle across the bowl, drawn in a 100x100 box and clipped to the acai surface.
function drizzlePath(waves: number, radius: number): string {
  const points: [number, number][] = [];
  for (let i = 0; i <= waves; i++) {
    const x = -radius * 0.92 + (i * radius * 1.84) / waves;
    const reach = Math.sqrt(Math.max(radius * radius - x * x, 0)) * 0.86;
    points.push([50 + x, 50 + (i % 2 === 0 ? -reach : reach)]);
  }
  let d = "";
  points.forEach(([x, y], i) => {
    const prev = points[i - 1];
    if (!prev) {
      d = `M${x.toFixed(2)} ${y.toFixed(2)}`;
      return;
    }
    const mid = (x - prev[0]) * 0.55;
    d += ` C${(prev[0] + mid).toFixed(2)} ${prev[1].toFixed(2)} ${(x - mid).toFixed(2)} ${y.toFixed(2)} ${x.toFixed(2)} ${y.toFixed(2)}`;
  });
  return d;
}

const SAUCES: Record<
  SauceId,
  { path: string; rotate: number; width: number; colorClass: string; opacity: number }
> = {
  chocolate: {
    path: drizzlePath(9, 38),
    rotate: -32,
    width: 2.3,
    colorClass: "stroke-sauce-chocolate",
    opacity: 0.96,
  },
  honey: {
    path: drizzlePath(7, 37),
    rotate: 38,
    width: 1.9,
    colorClass: "stroke-sauce-honey",
    opacity: 0.88,
  },
  peanut: {
    path: drizzlePath(5, 36),
    rotate: 96,
    width: 3.1,
    colorClass: "stroke-sauce-peanut",
    opacity: 0.97,
  },
};

const SAUCE_ORDER: SauceId[] = ["peanut", "chocolate", "honey"];

interface BowlPreviewProps {
  config: BowlConfig;
  label: string;
  className?: string;
  /** Turn off entry animations and size scaling, for small static thumbnails. */
  still?: boolean;
}

export function BowlPreview({ config, label, className, still = false }: BowlPreviewProps) {
  const scale = still ? 1 : SIZES[config.size].scale;

  return (
    <div
      role="img"
      aria-label={label}
      dir="ltr"
      data-testid="bowl-preview"
      className={cn("relative aspect-square select-none", className)}
    >
      <div
        className="absolute inset-0 transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{ transform: `scale(${scale})` }}
      >
        <div className="absolute inset-x-[10%] -bottom-[3%] h-[16%] rounded-[100%] bg-primary/30 blur-xl" />

        {BASE_IDS.map((id) => (
          <img
            key={id}
            src={BASE_IMAGES[id]}
            alt=""
            draggable={false}
            className={cn(
              "absolute inset-0 size-full transition-opacity duration-500",
              config.base === id ? "opacity-100" : "opacity-0",
            )}
          />
        ))}

        {TOPPING_IDS.filter((id) => config.toppings.includes(id)).map((id) =>
          TOPPING_PIECES[id].map((piece, i) => (
            <span
              key={`${id}-${i}`}
              data-topping={id}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${piece.left}%`,
                top: `${piece.top}%`,
                width: `${piece.size}%`,
                fontSize: "0.5rem",
              }}
            >
              <img
                src={TOPPING_IMAGES[id]}
                alt=""
                draggable={false}
                className={cn("block w-full food-shadow", !still && "animate-pop-in")}
                style={{
                  ["--rot" as string]: `${piece.rot}deg`,
                  transform: `rotate(${piece.rot}deg)`,
                  animationDelay: `${piece.delay}ms`,
                }}
              />
            </span>
          )),
        )}

        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 size-full food-shadow"
          style={{ fontSize: "0.3rem" }}
          aria-hidden="true"
        >
          <defs>
            <clipPath id="acai-surface">
              <circle cx="50" cy="50" r="41.5" />
            </clipPath>
          </defs>
          <g clipPath="url(#acai-surface)" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {SAUCE_ORDER.filter((id) => config.sauces.includes(id)).map((id) => {
              const sauce = SAUCES[id];
              return (
                <g key={id} data-sauce={id} transform={`rotate(${sauce.rotate} 50 50)`}>
                  <path
                    d={sauce.path}
                    pathLength={1}
                    strokeWidth={sauce.width}
                    opacity={sauce.opacity}
                    className={cn(sauce.colorClass, !still && "animate-drizzle")}
                  />
                  <path
                    d={sauce.path}
                    pathLength={1}
                    strokeWidth={sauce.width * 0.22}
                    transform="translate(-0.35 -0.35)"
                    className={cn("stroke-primary-foreground/45", !still && "animate-drizzle")}
                  />
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
