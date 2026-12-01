'use client';

import { useState, type FormEvent, type ReactNode } from 'react';
import { SERVICE_OPTIONS, SITE } from '@/lib/site';

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', boolean>>;
type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'ok'; text: string } | { kind: 'fail'; mailto: string };

export default function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const clear = (k: keyof Errors) => () => setErrors((e) => (e[k] ? { ...e, [k]: false } : e));

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const v = {
      name: String(fd.get('name') ?? '').trim(),
      organisation: String(fd.get('organisation') ?? '').trim(),
      email: String(fd.get('email') ?? '').trim(),
      phone: String(fd.get('phone') ?? '').trim(),
      service: String(fd.get('service') ?? ''),
      message: String(fd.get('message') ?? '').trim(),
      website: String(fd.get('website') ?? ''), // honeypot: real visitors never see or fill this
    };
    const e: Errors = {
      name: v.name.length < 2,
      email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email),
      phone: v.phone !== '' && !/^[0-9+()\-\s]{7,20}$/.test(v.phone),
      message: v.message.length < 10,
    };
    setErrors(e);
    if (Object.values(e).some(Boolean)) {
      (form.querySelector('.field.bad input, .field.bad textarea') as HTMLElement | null)?.focus();
      return;
    }

    setStatus({ kind: 'sending' });
    const ctrl = new AbortController();
    const timeout = window.setTimeout(() => ctrl.abort(), 15000);
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(v),
        signal: ctrl.signal,
        credentials: 'same-origin',
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean };
      if (!res.ok || !data.ok) throw new Error('rejected');
      setStatus({ kind: 'ok', text: `Thank you, ${v.name}. Your enquiry has been sent to Aadi Shakti Enterprises. We will reply by email or phone.` });
      form.reset();
    } catch {
      const body = `Name: ${v.name}\nOrganisation: ${v.organisation}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${v.service}\n\n${v.message}`;
      setStatus({ kind: 'fail', mailto: `mailto:${SITE.email}?subject=${encodeURIComponent('Website enquiry')}&body=${encodeURIComponent(body)}` });
    } finally {
      window.clearTimeout(timeout);
    }
  }

  const field = (k: keyof Errors, children: ReactNode) => <div className={`field${errors[k] ? ' bad' : ''}`}>{children}</div>;
  const sending = status.kind === 'sending';

  return (
    <form id="enq" noValidate autoComplete="on" onSubmit={onSubmit}>
      <div className="row">
        {field('name', <>
          <label htmlFor="f-name">Your Name <i>*</i></label>
          <input id="f-name" name="name" type="text" maxLength={80} autoComplete="name" required onInput={clear('name')} />
          <div className="err">Please enter your name.</div>
        </>)}
        <div className="field">
          <label htmlFor="f-org">Organisation</label>
          <input id="f-org" name="organisation" type="text" maxLength={120} autoComplete="organization" />
        </div>
      </div>
      <div className="row">
        {field('email', <>
          <label htmlFor="f-email">Email <i>*</i></label>
          <input id="f-email" name="email" type="email" maxLength={120} autoComplete="email" required onInput={clear('email')} />
          <div className="err">Please enter a valid email address.</div>
        </>)}
        {field('phone', <>
          <label htmlFor="f-phone">Phone</label>
          <input id="f-phone" name="phone" type="tel" maxLength={20} autoComplete="tel" onInput={clear('phone')} />
          <div className="err">Use digits, spaces, + or - only.</div>
        </>)}
      </div>
      <div className="field">
        <label htmlFor="f-service">What do you need?</label>
        <select id="f-service" name="service" defaultValue={SERVICE_OPTIONS[0]}>
          {SERVICE_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      {field('message', <>
        <label htmlFor="f-msg">Project Details <i>*</i></label>
        <textarea id="f-msg" name="message" maxLength={2000} required onInput={clear('message')} />
        <div className="err">Please tell us a little about your project (at least 10 characters).</div>
      </>)}
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-hp">Leave this field empty</label>
        <input id="f-hp" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="btn btn-primary" id="send" type="submit" disabled={sending}>
        {sending ? 'Sending…' : 'Send Enquiry'}
      </button>
      <div
        className={`status${status.kind === 'ok' ? ' ok' : status.kind === 'fail' ? ' fail' : ''}`}
        role="status"
        aria-live="polite"
      >
        {status.kind === 'ok' ? status.text : null}
        {status.kind === 'fail' ? (
          <>
            We could not send your enquiry just now. You can <a href={status.mailto}>send it from your email app</a>, or call {SITE.phones[0].display}.
          </>
        ) : null}
      </div>
    </form>
  );
}
