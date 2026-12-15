'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check } from 'lucide-react';
import { WAITLIST } from '@/config/site';
import { cn } from '@/lib/utils';

const INTERESTS = ['Omega-3', 'Magnesium', 'Both'] as const;
type Interest = (typeof INTERESTS)[number];

const schema = z.object({
  email: z.string().min(1, 'Enter your email address').email('Enter a valid email address'),
  phone: z
    .string()
    .regex(/^[+\d\s-]*$/, 'Use digits only, with an optional +91')
    .optional(),
  company: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;
type Status = 'idle' | 'sending' | 'done' | 'error';

const INPUT =
  'h-[52px] w-full rounded-full border-[1.5px] border-[var(--color-border-mid)] bg-white px-5 text-[16px] text-ink transition-colors placeholder:text-ink-muted hover:border-ink-muted focus:border-ink focus:outline-none';

interface WaitlistFormProps {
  /** Compact: one email row, for the hero. Full: interest, email and mobile. */
  variant?: 'compact' | 'full';
  className?: string;
}

export function WaitlistForm({ variant = 'full', className }: WaitlistFormProps) {
  const compact = variant === 'compact';
  const [interest, setInterest] = useState<Interest>('Both');
  const [status, setStatus] = useState<Status>('idle');
  const fieldId = compact ? 'hero' : 'wl';

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          ...values,
          interest,
          source: compact ? 'hero' : 'waitlist',
        }),
      });
      setStatus(res.ok ? 'done' : 'error');
    } catch {
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div
        role="status"
        className={cn('flex items-start gap-3 rounded-[20px] bg-white p-5 text-[15px] leading-[1.55] text-ink', className)}
      >
        <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-lemon">
          <Check className="h-4 w-4" strokeWidth={3} aria-hidden />
        </span>
        <span>
          <b className="block font-semibold">{WAITLIST.done}</b>
          {WAITLIST.doneBody}
        </span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={className}>
      {/* Honeypot, hidden from people and screen readers. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${fieldId}-company`}>Company</label>
        <input id={`${fieldId}-company`} tabIndex={-1} autoComplete="off" {...register('company')} />
      </div>

      {!compact && (
        <>
          <p id={`${fieldId}-interest`} className="mb-3 text-[15px] font-medium text-ink">
            {WAITLIST.interestLabel}
          </p>
          <div role="group" aria-labelledby={`${fieldId}-interest`} className="mb-6 flex flex-wrap gap-2">
            {INTERESTS.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={interest === option}
                onClick={() => setInterest(option)}
                className={cn(
                  'min-h-[46px] flex-1 rounded-full border-[1.5px] px-4 py-2 text-[15px] font-medium transition-colors',
                  interest === option
                    ? 'border-ink bg-ink text-white'
                    : 'border-[var(--color-border-mid)] bg-white text-ink hover:border-ink',
                )}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      <div className={cn(compact ? 'flex flex-col gap-2.5 sm:flex-row' : 'mb-4')}>
        <div className="flex-1">
          <label htmlFor={`${fieldId}-email`} className={cn(compact ? 'sr-only' : 'mb-2 block text-[15px] font-medium')}>
            Email
          </label>
          <input
            id={`${fieldId}-email`}
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${fieldId}-email-error` : undefined}
            className={INPUT}
            {...register('email')}
          />
        </div>
        {compact && (
          <button
            type="submit"
            disabled={status === 'sending'}
            className="h-[52px] flex-none rounded-full bg-ink px-7 text-[16px] font-medium text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
          >
            {status === 'sending' ? 'Joining…' : WAITLIST.submit}
          </button>
        )}
      </div>
      {errors.email && (
        <p id={`${fieldId}-email-error`} role="alert" className="mt-2 text-[14px] font-medium text-[#A3261B]">
          {errors.email.message}
        </p>
      )}

      {!compact && (
        <>
          <div className="mb-6">
            <label htmlFor={`${fieldId}-phone`} className="mb-2 block text-[15px] font-medium">
              Mobile <span className="font-normal text-ink-soft">(optional)</span>
            </label>
            <input
              id={`${fieldId}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+91"
              aria-invalid={Boolean(errors.phone)}
              className={INPUT}
              {...register('phone')}
            />
            {errors.phone && (
              <p role="alert" className="mt-2 text-[14px] font-medium text-[#A3261B]">
                {errors.phone.message}
              </p>
            )}
          </div>
          <button
            type="submit"
            disabled={status === 'sending'}
            className="h-[54px] w-full rounded-full bg-ink px-7 text-[16px] font-medium text-white transition-colors hover:bg-ink-soft disabled:opacity-60"
          >
            {status === 'sending' ? 'Joining…' : WAITLIST.submit}
          </button>
        </>
      )}

      {status === 'error' && (
        <p role="alert" className="mt-3 text-[14px] font-medium text-[#A3261B]">
          {WAITLIST.error}
        </p>
      )}
    </form>
  );
}
