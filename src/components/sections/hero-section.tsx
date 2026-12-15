import { Bottle } from '@/components/brand/bottle';
import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { HERO } from '@/config/site';

/*
 * Hero: the yellow field, the line, a one-row waitlist form, and the two
 * bottles standing in front of the moon arch. The bottles rising in on load
 * is the page's single motion moment (off under reduced motion).
 */

// "The science of feeling normal again." → "The science of" / "feeling" + accent.
const lead = HERO.title.slice(0, HERO.title.lastIndexOf(HERO.accent)).trim();
const line1 = lead.slice(0, lead.lastIndexOf(' '));
const line2 = lead.slice(lead.lastIndexOf(' ') + 1);

export function HeroSection() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-lemon">
      <div className="container-page grid items-end gap-6 pt-[clamp(48px,7vw,104px)] lg:grid-cols-[1.15fr_1fr]">
        <div className="lg:pb-[clamp(40px,6vw,104px)]">
          <h1
            id="hero-title"
            className="font-display text-[clamp(46px,6.6vw,104px)] font-medium leading-[0.92] tracking-[-0.05em] text-ink"
          >
            <span className="block">{line1}</span>
            <span className="block">
              {line2}{' '}
              <span className="accent inline-block pr-[0.06em] text-[1.1em] leading-[0.82]">{HERO.accent}</span>
            </span>
          </h1>
          <p className="mt-[clamp(20px,2.4vw,32px)] max-w-[34ch] text-[clamp(18px,1.6vw,22px)] leading-[1.45] text-ink">
            {HERO.lead}
          </p>
          <WaitlistForm variant="compact" className="mt-7 max-w-[520px]" />
          <p className="mt-3 max-w-[46ch] text-[14px] leading-[1.5] text-ink/75">{HERO.note}</p>
        </div>

        {/* Bottles on the moon arch */}
        <div className="relative mx-auto w-full max-w-[500px] self-end">
          <div
            aria-hidden
            className="arch absolute inset-x-[4%] bottom-0 top-[4%] bg-moon"
            style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
          />
          <div className="relative grid grid-cols-2 items-end gap-[3%] px-[8%] pt-[16%]">
            <div className="hero-rise">
              <Bottle kind="omega-3" title="Staple Omega-3 pack concept" />
            </div>
            <div className="hero-rise hero-rise-late">
              <Bottle kind="magnesium" title="Staple Magnesium pack concept" />
            </div>
          </div>
          <p className="relative pb-4 pt-2 text-center text-[13px] text-ink/70">Pack concept. Formulation not final.</p>
        </div>
      </div>
    </section>
  );
}
