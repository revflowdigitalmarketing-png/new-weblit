import { BriefCard } from "@/components/site/BriefCard";
import { Container } from "@/components/site/Container";
import { Reveal } from "@/components/site/Reveal";
import { SectionIntro } from "@/components/site/SectionIntro";
import { differentiator } from "@/content/copy";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const [one, two, three] = differentiator.steps;

const card = "flex h-full flex-col rounded-[1.5rem] p-5 text-left sm:p-6";
const label = "text-xs font-medium uppercase tracking-[0.14em] text-ink/45";
const title = "mt-2 text-lg font-medium leading-snug tracking-[-0.03em] sm:text-xl";

/** How it works, in three steps. Step 1 is where the visitor starts. */
export function Process() {
  return (
    <section id="start" aria-labelledby="process-heading" className="py-24 sm:py-32">
      <Container>
        <SectionIntro
          id="process-heading"
          heading={differentiator.heading}
          description={differentiator.description}
        />

        <ol className="mx-auto mt-12 grid max-w-[1080px] gap-3 sm:mt-14 lg:grid-cols-3">
          {/* Step 1: describe your business */}
          <Reveal as="li" className="h-full min-w-0">
            <div className={cn(card, softCard)}>
              <Sheen />
              <p className={label}>{one?.label}</p>
              <h3 className={title}>{one?.title}</h3>
              <div className="mt-5 min-w-0 flex-1 [&>form]:h-full">
                <BriefCard stacked />
              </div>
            </div>
          </Reveal>

          {/* Step 2: 72 hours */}
          <Reveal as="li" className="h-full min-w-0" delay={80}>
            <div className={cn(card, "bg-fill")}>
              <p className={label}>{two?.label}</p>
              <h3 className={title}>{two?.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/70">{two?.body}</p>
              <div className="mt-auto pt-8">
                <CountUpBig text={two?.big ?? ""} />
                <p className="mt-2 text-sm text-ink/55">{two?.bigNote}</p>
              </div>
            </div>
          </Reveal>

          {/* Step 3: see it, then pay */}
          <Reveal as="li" className="h-full min-w-0" delay={160}>
            <div className={cn(card, softCard)}>
              <SoftGlow />
              <p className={label}>{three?.label}</p>
              <h3 className={title}>{three?.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink/65">{three?.body}</p>

              <div className="mt-auto pt-8">
                <p className="flex items-baseline gap-2">
                  <span className="text-[2.4rem] font-medium leading-none tracking-[-0.04em] text-ink">
                    {three?.figure}
                  </span>
                  <span className="text-sm text-ink/55">{three?.figureNote}</span>
                </p>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <ul className="flex flex-wrap gap-1.5">
                    {three?.stages?.map((st) => (
                      <li
                        key={st}
                        className="rounded-full bg-white/[0.06] px-2.5 py-1 text-xs text-ink/80 shadow-[inset_0_0_0_1px_oklch(1_0_0/0.07)]"
                      >
                        {st}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/contact"
                    aria-label={three?.cta}
                    title={three?.cta}
                    className="group shrink-0"
                  >
                    <span className="grid size-11 place-items-center rounded-full bg-white text-paper transition-transform duration-300 group-hover:scale-105">
                      <ArrowRight className="size-4" strokeWidth={2} aria-hidden />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </ol>
      </Container>
    </section>
  );
}

/**
 * "72 hours" in a green-to-black gradient. The number counts up from 0
 * every time the card scrolls into view (instant under reduced motion).
 */
function CountUpBig({ text }: { text: string }) {
  const match = /^(\d+)(.*)$/.exec(text);
  const target = match ? Number(match[1]) : 0;
  const rest = match ? match[2] : text;
  const ref = useRef<HTMLParagraphElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    const el = ref.current;
    if (!el || !match) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setN(0);
    let raf = 0;
    const run = () => {
      cancelAnimationFrame(raf);
      const start = performance.now();
      const dur = 1600;
      const tick = (now: number) => {
        const t = Math.min(1, Math.max(0, (now - start) / dur));
        setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) run();
        else {
          cancelAnimationFrame(raf);
          setN(0);
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target]);

  return (
    <p
      ref={ref}
      aria-label={text}
      className="whitespace-nowrap bg-[linear-gradient(160deg,#3dc072_0%,#2a8f50_45%,#0c2414_100%)] bg-clip-text pb-1 text-[clamp(3rem,2.2rem+3vw,4.5rem)] font-semibold leading-none tracking-[-0.045em] text-transparent"
    >
      <span aria-hidden className="inline-block min-w-[1.7ch] tracking-[-0.085em] tabular-nums">
        {match ? n : ""}
      </span>
      <span aria-hidden>{rest}</span>
    </p>
  );
}

/** Cards 1 and 3, after the reference: near-black, fine grain, a faint edge. */
const softCard =
  "relative isolate overflow-hidden bg-[#0b0e0c] shadow-[inset_0_0_0_1px_oklch(1_0_0/0.05)]";

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/** Beam of green light rising from the bottom, plus film grain. Decorative only. */
function SoftGlow() {
  // light leaking up from the bottom edge, after the reference: a soft-sided beam
  // leaning right as it rises, a dark gap, then a faint second sliver at the edge
  const fadeUp = "linear-gradient(to top, #000 0%, rgba(0,0,0,.55) 45%, transparent 85%)";
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div
        className="beam-sway absolute -bottom-[10%] left-[22%] h-[120%] w-[62%] origin-bottom bg-[linear-gradient(90deg,transparent_0%,oklch(0.36_0.1_152/0.35)_30%,oklch(0.55_0.15_153/0.75)_62%,oklch(0.6_0.16_153/0.85)_70%,transparent_80%)] blur-[18px]"
        style={{ maskImage: fadeUp, WebkitMaskImage: fadeUp }}
      />
      <div
        className="beam-sway-b absolute -bottom-[5%] right-[2%] h-[70%] w-[16%] origin-bottom bg-[linear-gradient(90deg,transparent,oklch(0.5_0.13_153/0.45)_55%,transparent)] blur-[10px]"
        style={{ maskImage: fadeUp, WebkitMaskImage: fadeUp }}
      />
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}

/** Card 1: no light effect, just grain and a faint sheen from the top edge. */
function Sheen() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[linear-gradient(180deg,oklch(1_0_0/0.045),transparent)]" />
      <div
        className="absolute inset-0 opacity-[0.16] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />
    </div>
  );
}
