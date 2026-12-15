import { WaitlistForm } from '@/components/waitlist/waitlist-form';
import { WAITLIST } from '@/config/site';

export function WaitlistSection() {
  return (
    <section id="waitlist" aria-labelledby="waitlist-title" className="bg-lemon py-[clamp(56px,7vw,112px)]">
      <div className="container-page grid grid-cols-1 items-center gap-9 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <h2
            id="waitlist-title"
            className="max-w-[14ch] font-display text-[clamp(40px,5.6vw,80px)] font-medium leading-[0.98] tracking-[-0.04em]"
          >
            {WAITLIST.title}
          </h2>
          <p className="mt-5 max-w-[42ch] text-[18px] leading-[1.55]">{WAITLIST.body}</p>
        </div>
        <div className="rounded-[28px] bg-white p-[clamp(24px,3vw,40px)]">
          <WaitlistForm variant="full" />
        </div>
      </div>
    </section>
  );
}
