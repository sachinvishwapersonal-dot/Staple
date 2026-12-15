import { Bottle } from '@/components/brand/bottle';
import { Softgel } from '@/components/brand/softgel';
import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { HERO } from '@/config/site';

/*
 * Hero: the line and a one-row waitlist form on the yellow field, beside a
 * navy stage where the two packs stand in front of a yellow sun. Two notes
 * point at the labels, because the label is the product's promise. The packs
 * rising in on load is the page's single motion moment (off under reduced
 * motion).
 */

// "The science of feeling normal again." → "The science of" / "feeling" + accent.
const lead = HERO.title.slice(0, HERO.title.lastIndexOf(HERO.accent)).trim();
const line1 = lead.slice(0, lead.lastIndexOf(' '));
const line2 = lead.slice(lead.lastIndexOf(' ') + 1);

function Note({ title, body, className }: { title: string; body: string; className: string }) {
  return (
    <div
      className={`hero-rise hero-rise-note absolute z-20 max-w-[44%] rounded-[14px] bg-white px-3 py-2 shadow-[0_10px_30px_-12px_rgba(8,20,60,0.55)] sm:px-4 sm:py-3 ${className}`}
    >
      <p className="text-[12px] font-semibold leading-[1.25] text-ink sm:text-[15px]">{title}</p>
      <p className="mt-0.5 text-[11px] leading-[1.3] text-ink-soft sm:text-[13px]">{body}</p>
    </div>
  );
}

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-lemon">
      <div className="container-page grid items-center gap-[clamp(32px,4vw,64px)] py-[clamp(40px,6vw,88px)] lg:grid-cols-[1.12fr_0.95fr]">
        <div>
          <h1
            id="hero-title"
            className="font-display text-[clamp(48px,6.2vw,96px)] font-medium leading-[0.9] tracking-[-0.055em] text-ink"
          >
            <span className="block">{line1}</span>
            <span className="block">{line2}</span>
            <span className="accent block pr-[0.06em] text-[1.08em] leading-[0.95]">{HERO.accent}</span>
          </h1>
          <p className="mt-[clamp(20px,2.4vw,32px)] max-w-[34ch] text-[clamp(18px,1.6vw,22px)] leading-[1.45] text-ink">
            {HERO.lead}
          </p>
          <WaitlistForm variant="compact" className="mt-7 max-w-[520px]" />
          <p className="mt-3 max-w-[46ch] text-[14px] leading-[1.5] text-ink/75">{HERO.note}</p>
        </div>

        {/* The stage */}
        <figure className="relative m-0">
          <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[clamp(24px,3vw,40px)] bg-ink">
            {/* Sun */}
            <div aria-hidden className="absolute left-1/2 top-[9%] aspect-square w-[80%] -translate-x-1/2 rounded-full bg-lemon" />
            <div aria-hidden className="absolute left-1/2 top-[9%] aspect-square w-[80%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgba(255,255,255,0.45),transparent_55%)]" />
            {/* Floor */}
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-[14%] bg-[#1C3A8A]" />

            {/* Connector lines from the notes to the labels */}
            <svg aria-hidden viewBox="0 0 100 120" preserveAspectRatio="none" className="absolute inset-0 z-10 h-full w-full">
              <g fill="none" stroke="#ffffff" strokeWidth="1.25" strokeDasharray="3 3" vectorEffect="non-scaling-stroke">
                <path d="M 74 23 L 74 73" vectorEffect="non-scaling-stroke" />
                <path d="M 20 45 L 24 78" vectorEffect="non-scaling-stroke" />
              </g>
              <circle cx="74" cy="73.5" r="1.1" fill="#ffffff" />
              <circle cx="24" cy="78.5" r="1.1" fill="#ffffff" />
            </svg>

            {/* Packs */}
            <div className="hero-rise hero-rise-late absolute bottom-[9%] left-[6%] z-0 w-[37%]">
              <Bottle kind="magnesium" title="Staple Magnesium pack concept" />
            </div>
            <div className="hero-rise absolute bottom-[5%] right-[8%] z-0 w-[50%]">
              <Bottle kind="omega-3" title="Staple Omega-3 pack concept" />
            </div>

            {/* Loose softgels on the floor */}
            <Softgel className="absolute bottom-[3%] left-[40%] z-0 w-[9%]" rotate={-12} />
            <Softgel className="absolute bottom-[1.5%] left-[30%] z-0 w-[7%]" rotate={18} />
            <Softgel className="absolute bottom-[2%] right-[2%] z-0 w-[8%]" rotate={-28} />

            {/* Notes */}
            <Note
              title="EPA + DHA per serving"
              body="On the front of the label, not oil weight"
              className="right-[5%] top-[7%]"
            />
            <Note title="Magnesium compound" body="Named, with elemental magnesium per serving" className="left-[5%] top-[25%]" />
          </div>
          <figcaption className="pt-3 text-center text-[13px] text-ink/70">Pack concept. Formulation not final.</figcaption>
        </figure>
      </div>
    </section>
  );
}
