'use client';

import Link from 'next/link';
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Phone, X } from 'lucide-react';
import { siteContent } from '@/data/content';
import { SITE_TITLE, buildLeadMailto, callbackTimes, sendLead } from '@/lib/leads';
import { trackLeadConversion } from '@/lib/tracking';

// Persistent quote / callback / call bar pinned to the bottom centre of every
// page. Rendered once from the root layout; pages reserve space for it via the
// padding rules on .site-footer / last-section in globals.css.
//
// "Get a callback" opens a short form in a modal. It stays a real link to
// /quote?callback=1 underneath, so without JavaScript the click still lands on
// the full quote form with the callback flag set.
export function StickyCta() {
  const telHref = `tel:${siteContent.contact.phone.replaceAll(' ', '')}`;
  const [open, setOpen] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [fallbackHref, setFallbackHref] = useState('');
  const dialogRef = useRef<HTMLDivElement>(null);
  const firstFieldRef = useRef<HTMLInputElement>(null);
  const openerRef = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setError('');
    // Drop a "#callback" deep link so the form can be reopened and the hash
    // is not left behind in a shared/bookmarked URL.
    if (window.location.hash === '#callback') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    openerRef.current?.focus();
  }, []);

  // Lets anything outside React open the callback form — specifically the
  // GoHighLevel chat bot, which hands off to this after hours by linking to
  // "#callback". Also exposes window.quickSignage.openCallback() so a bot
  // reply or any other script can trigger it directly.
  useEffect(() => {
    const openCallback = () => {
      setSent(false);
      setOpen(true);
    };
    const onHashChange = () => {
      if (window.location.hash === '#callback') openCallback();
    };
    onHashChange();
    window.addEventListener('hashchange', onHashChange);
    const api = (window.quickSignage ??= {});
    api.openCallback = openCallback;
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      if (window.quickSignage?.openCallback === openCallback) {
        delete window.quickSignage.openCallback;
      }
    };
  }, []);

  // Escape to close, focus the first field on open, and keep the page behind
  // from scrolling while the dialog is up.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    firstFieldRef.current?.focus();
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, close]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '');
    const email = String(data.get('email') || '');
    const phone = String(data.get('phone') || '');
    const bestTime = String(data.get('best_time') || callbackTimes[0]);

    // Declared outside the try so the catch can offer it as a mailto fallback.
    const payload = {
        _subject: `Callback request — ${name || 'No name given'} — ${SITE_TITLE}`,
        _replyto: email,
        _captcha: 'false',
        _template: 'table',
        Source: SITE_TITLE,
        'Request Type': 'Callback requested — phone preferred',
        Name: name,
        Email: email,
        Phone: phone,
        'Best Time To Call': bestTime,
      Details: `Callback requested from the site-wide callback button. Preferred time: ${bestTime}.`,
    };

    setSending(true);
    try {
      // Same inbox and same capitalised field names as the full quote form, so
      // the Odoo lead parser reads both the same way.
      await sendLead(payload);
      trackLeadConversion('callback-bar');
      setSent(true);
    } catch {
      // Delivery failed — keep the lead recoverable rather than losing it.
      setFallbackHref(buildLeadMailto(payload));
      setError(`We could not send that automatically. Please email it to us instead, or call ${siteContent.contact.phone}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <div className="sticky-cta" aria-label="Contact Quick Signage">
        <Link className="sticky-cta-btn sticky-cta-quote" href="/quote">
          Get a quotation
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
        <a
          ref={openerRef}
          className="sticky-cta-btn sticky-cta-callback"
          href="/quote?callback=1"
          aria-haspopup="dialog"
          onClick={(event) => {
            event.preventDefault();
            setSent(false);
            setOpen(true);
          }}
        >
          Get a callback
        </a>
        <a
          className="sticky-cta-btn sticky-cta-call"
          href={telHref}
          aria-label={`Call Quick Signage on ${siteContent.contact.phone}`}
          title={`Call ${siteContent.contact.phone}`}
        >
          <Phone size={18} aria-hidden="true" />
        </a>
      </div>

      {open && (
        <div
          className="callback-overlay"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <div
            className="callback-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="callback-title"
          >
            <button type="button" className="callback-close" onClick={close} aria-label="Close">
              <X size={18} aria-hidden="true" />
            </button>

            {sent ? (
              <div className="callback-success">
                <Check size={30} aria-hidden="true" />
                <h2 id="callback-title">Thanks. We will call you back.</h2>
                <p>
                  Our team will ring you at the time you picked. In a hurry? Call{' '}
                  <a href={telHref}>{siteContent.contact.phone}</a>.
                </p>
                <button type="button" className="btn btn-secondary" onClick={close}>
                  Close
                </button>
              </div>
            ) : (
              <form className="callback-form" onSubmit={submit}>
                <p className="eyebrow">Request a callback</p>
                <h2 id="callback-title">Tell us when suits and we will ring you.</h2>
                <p className="callback-hours">{siteContent.contact.hours}</p>

                <label>
                  Your name
                  <input ref={firstFieldRef} name="name" autoComplete="name" required />
                </label>
                <label>
                  Email
                  <input type="email" name="email" autoComplete="email" required />
                </label>
                <label>
                  Phone
                  <input type="tel" name="phone" autoComplete="tel" required />
                </label>
                <label>
                  Best time to call
                  <select name="best_time" defaultValue={callbackTimes[0]}>
                    {callbackTimes.map((time) => (
                      <option value={time} key={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </label>

                {error && (
                  <p className="callback-error">
                    {error}
                    {fallbackHref && (
                      <>
                        {' '}
                        <a href={fallbackHref}>Email my details</a>
                      </>
                    )}
                  </p>
                )}

                <button className="btn btn-primary" type="submit" disabled={sending}>
                  {sending ? 'Sending…' : <>Request my callback <ArrowRight size={16} /></>}
                </button>
                <p className="callback-footnote">
                  Prefer to talk now? Call <a href={telHref}>{siteContent.contact.phone}</a>.
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
