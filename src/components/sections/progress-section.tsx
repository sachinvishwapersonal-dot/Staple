import { Check } from 'lucide-react';
import { STATUS } from '@/config/site';
import { cn } from '@/lib/utils';

type StepState = 'Done' | 'In progress' | 'Pending';
const STEPS: { label: string; state: StepState }[] = [...STATUS.items];

/** Ritual's centred statement over a soft yellow glow, holding the four steps before orders open. */
export function ProgressSection() {
  const done = STEPS.filter((step) => step.state === 'Done').length;

  return (
    <section id="progress" aria-labelledby="progress-title" className="relative overflow-hidden py-[clamp(80px,10vw,152px)]">
      <div aria-hidden className="glow absolute inset-0" />
      <div className="container-page relative text-center">
        <h2
          id="progress-title"
          className="font-display text-[clamp(40px,5.4vw,80px)] font-normal leading-[1] tracking-[-0.045em]"
        >
          Before orders <span className="accent">open</span>
        </h2>
        <p className="prose-serif mx-auto mt-6 max-w-[46ch] text-[clamp(18px,1.4vw,20px)]">{STATUS.note}</p>

        <ol className="mx-auto mt-[clamp(40px,5vw,64px)] grid max-w-[1080px] grid-cols-1 text-left sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const active = step.state === 'In progress';
            const complete = step.state === 'Done';
            return (
              <li key={step.label} className="border-t border-ink px-1 py-6 sm:pr-6">
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'grid h-8 w-8 place-items-center rounded-full text-[14px] font-medium',
                      complete ? 'bg-ink text-white' : active ? 'bg-lemon text-ink' : 'border border-[var(--color-border-strong)] text-ink-soft',
                    )}
                  >
                    {complete ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : index + 1}
                  </span>
                  <span className={cn('caps', active ? 'text-ink' : 'text-ink-soft')}>{step.state}</span>
                </div>
                <p className="mt-4 max-w-[22ch] text-[18px] leading-[1.35]">{step.label}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-2 text-[14px] text-ink-soft">
          {done} of {STEPS.length} done
        </p>

        <a
          href="/#waitlist"
          className="mt-10 inline-flex h-[52px] items-center rounded-full bg-ink px-8 text-[15px] font-medium text-white transition-colors hover:bg-ink-soft"
        >
          Join the waitlist
        </a>
      </div>
    </section>
  );
}
