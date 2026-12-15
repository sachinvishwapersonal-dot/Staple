import { Check } from 'lucide-react';
import { STATUS } from '@/config/site';
import { cn } from '@/lib/utils';

type StepState = 'Done' | 'In progress' | 'Pending';
const STEPS: { label: string; state: StepState }[] = [...STATUS.items];

/** The four steps before orders open, in order. */
export function ProgressSection() {
  const done = STEPS.filter((step) => step.state === 'Done').length;

  return (
    <section id="progress" aria-labelledby="progress-title" className="bg-ink py-[clamp(64px,8vw,112px)] text-white">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2
            id="progress-title"
            className="font-display text-[clamp(36px,4.6vw,64px)] font-medium leading-[1.04] tracking-[-0.035em]"
          >
            {STATUS.title}
          </h2>
          <p className="max-w-[38ch] text-[17px] leading-[1.55] text-white/75">{STATUS.note}</p>
        </div>

        <ol className="mt-[clamp(32px,4vw,56px)] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, index) => {
            const active = step.state === 'In progress';
            const complete = step.state === 'Done';
            return (
              <li key={step.label} className="border-t-[3px] border-white/20 py-6 pr-6 first:border-lemon">
                <span
                  className={cn(
                    'grid h-10 w-10 place-items-center rounded-full text-[15px] font-semibold',
                    complete ? 'bg-white text-ink' : active ? 'bg-lemon text-ink' : 'border-2 border-white/30 text-white/70',
                  )}
                >
                  {complete ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : index + 1}
                </span>
                <p className="mt-5 max-w-[22ch] text-[19px] font-medium leading-[1.3]">{step.label}</p>
                <p className={cn('mt-2 text-[15px]', active ? 'text-lemon' : 'text-white/60')}>{step.state}</p>
              </li>
            );
          })}
        </ol>
        <p className="mt-4 text-[14px] text-white/60">
          {done} of {STEPS.length} done
        </p>
      </div>
    </section>
  );
}
