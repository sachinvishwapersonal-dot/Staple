import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { WAITLIST } from '@/config/site';

/** Ritual's "We have high standards for emails too" block, ending on a thick navy rule. */
export function WaitlistSection() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="border-b-[6px] border-ink">
      <div className="container-page grid grid-cols-1 gap-10 py-[clamp(72px,9vw,136px)] lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2
            id="waitlist-title"
            className="max-w-[14ch] font-display text-[clamp(40px,5.2vw,76px)] font-normal leading-[1] tracking-[-0.045em]"
          >
            Read the label <span className="accent">before you buy</span>
          </h2>
          <p className="prose-serif mt-6 max-w-[42ch] text-[clamp(18px,1.4vw,20px)]">{WAITLIST.body}</p>
        </div>
        <div className="rounded-[16px] bg-mist p-[clamp(24px,3vw,40px)]">
          <WaitlistForm variant="full" />
        </div>
      </div>
    </section>
  );
}
