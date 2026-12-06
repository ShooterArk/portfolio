'use server';

import { Resend } from 'resend';
import { validateEmail } from '@/helpers/utils';

const FROM = 'Yawar Shah Portfolio <no-reply@yawarshah.com>';
const TO = 'yawar.uet@gmail.com';

export type InquiryInput = {
  projectType: string;
  services: string[];
  budget: string;
  timeline: string;
  name: string;
  email: string;
  website: string;
  message: string;
  /** Honeypot: hidden from people, bots tend to fill it in. Must be empty. */
  company: string;
};

export type InquiryResult = { ok: true } | { ok: false; error: string };

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

// Server Actions are public endpoints, so never trust what the form sent.
const clean = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : '';

export async function sendInquiry(input: InquiryInput): Promise<InquiryResult> {
  // Bot filled the honeypot: pretend it worked and send nothing.
  if (clean(input?.company, 200)) return { ok: true };

  const data = {
    projectType: clean(input?.projectType, 100),
    services: Array.isArray(input?.services)
      ? input.services.map((s) => clean(s, 60)).filter(Boolean).slice(0, 10)
      : [],
    budget: clean(input?.budget, 60),
    timeline: clean(input?.timeline, 60),
    name: clean(input?.name, 120),
    email: clean(input?.email, 200),
    website: clean(input?.website, 300),
    message: clean(input?.message, 5000),
  };

  if (!data.projectType || !data.budget || !data.timeline || !data.services.length) {
    return { ok: false, error: 'Please complete all the project questions.' };
  }
  if (!data.name) return { ok: false, error: 'Please enter your name.' };
  if (!validateEmail(data.email)) {
    return { ok: false, error: 'Please enter a valid email address.' };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error('sendInquiry: RESEND_API_KEY is not set');
    return { ok: false, error: 'Email is not configured. Please try again later.' };
  }

  const rows: [string, string][] = [
    ['Name', data.name],
    ['Email', data.email],
    ['Project type', data.projectType],
    ['Services', data.services.join(', ')],
    ['Budget', data.budget],
    ['Timeline', data.timeline],
    ['Website', data.website || '—'],
  ];

  const html = `
    <div style="font-family:system-ui,-apple-system,sans-serif;font-size:15px;color:#111;max-width:600px">
      <h2 style="margin:0 0 16px">New project inquiry</h2>
      <table style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) => `
          <tr>
            <td style="padding:8px 12px 8px 0;color:#666;white-space:nowrap;vertical-align:top">${label}</td>
            <td style="padding:8px 0">${escapeHtml(value)}</td>
          </tr>`
          )
          .join('')}
      </table>
      <h3 style="margin:24px 0 8px">Message</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(data.message || '(no message)')}</p>
      <p style="margin-top:32px;color:#888;font-size:13px">Reply to this email to answer ${escapeHtml(data.name)} directly.</p>
    </div>`;

  const text = [
    'New project inquiry',
    '',
    ...rows.map(([label, value]) => `${label}: ${value}`),
    '',
    'Message:',
    data.message || '(no message)',
  ].join('\n');

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: FROM,
      to: TO,
      replyTo: data.email,
      subject: `New project inquiry: ${data.name} — ${data.projectType}`,
      html,
      text,
    });
    if (error) {
      console.error('sendInquiry: Resend error', error);
      return { ok: false, error: 'Could not send your message. Please try again.' };
    }
    return { ok: true };
  } catch (err) {
    console.error('sendInquiry: unexpected error', err);
    return { ok: false, error: 'Could not send your message. Please try again.' };
  }
}
