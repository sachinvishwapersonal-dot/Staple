import { NextResponse } from 'next/server';
import { z } from 'zod';

/*
 * Waitlist signups.
 *
 * Each signup is forwarded as JSON to WAITLIST_WEBHOOK_URL (a Google Sheets
 * Apps Script, Zapier/Make hook or an email-tool endpoint). Until that
 * variable is set, the route refuses the signup with 503 so the form can say
 * so, instead of telling people they are on a list that does not exist.
 */

const schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z
    .string()
    .trim()
    .max(20)
    .regex(/^[+\d\s-]*$/)
    .optional()
    .or(z.literal('')),
  interest: z.enum(['Omega-3', 'Magnesium', 'Both']),
  source: z.enum(['hero', 'waitlist']).default('waitlist'),
  // Honeypot: real people never see or fill this field.
  company: z.string().max(0).optional().or(z.literal('')),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'invalid' }, { status: 400 });
  }

  const { company, ...signup } = parsed.data;
  // Bots fill the honeypot; accept quietly and drop.
  if (company) return NextResponse.json({ ok: true });

  const webhook = process.env.WAITLIST_WEBHOOK_URL;
  if (!webhook) {
    return NextResponse.json({ error: 'not_configured' }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...signup, createdAt: new Date().toISOString() }),
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`webhook ${res.status}`);
  } catch (error) {
    console.error('waitlist forward failed', error);
    return NextResponse.json({ error: 'upstream' }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
