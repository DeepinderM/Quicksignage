'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { FormEvent, Suspense, useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, Phone } from 'lucide-react';
import { allPackages } from '@/data/businesses';
import { siteContent } from '@/data/content';
import { FORMSUBMIT_ENDPOINT, SITE_TITLE, buildLeadMailto, sendLead } from '@/lib/leads';
import { trackLeadConversion } from '@/lib/tracking';
import './quote.css';

const solutionScopes = ['Launching a new business', 'Refreshing an existing business', 'Rebranding a shopfront or workplace', 'Rolling out a fleet or multiple locations', 'Planning a campaign or opening'];

function SolutionForm() {
  const params = useSearchParams();
  // This is a static export (no server at request time), so the prerendered HTML
  // never has real query params. Reading them straight from useSearchParams on the
  // first client render would then disagree with that static markup and React
  // would flag a hydration mismatch. Staying on empty defaults until after mount
  // guarantees the first client render matches the static HTML, then a normal
  // (non-hydration) update fills in the real values a moment later.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const businessParam = mounted ? params.get('business') || '' : '';
  const tierParam = mounted ? params.get('tier') || '' : '';
  const itemsParam = mounted ? params.get('items') || '' : '';
  // Set by the "Get a callback" button in the persistent bottom bar — the form
  // is the same, but the lead is flagged so the team rings rather than emails.
  const wantsCallback = mounted ? params.get('callback') === '1' : false;
  const selectedItems = itemsParam ? itemsParam.split('|').filter(Boolean) : [];
  const isCustomTier = tierParam.toLowerCase() === 'customized';
  const businessLabel = allPackages.find((business) => business.slug === businessParam)?.name;
  const tierLabel = tierParam ? tierParam.charAt(0).toUpperCase() + tierParam.slice(1) : '';

  const packageSummary = !tierParam
    ? ''
    : isCustomTier
      ? selectedItems.length > 0
        ? `Customized package${businessLabel ? ` for ${businessLabel}` : ''} — selected: ${selectedItems.join(', ')}.`
        : `Customized package${businessLabel ? ` for ${businessLabel}` : ''} — no specific items ticked yet.`
      : `${tierLabel} package${businessLabel ? ` for ${businessLabel}` : ''}.`;

  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const [fallbackHref, setFallbackHref] = useState('');
  const [selectedScopes, setSelectedScopes] = useState<string[]>([]);
  const toggleScope = (scope: string) => setSelectedScopes((current) => current.includes(scope) ? current.filter((item) => item !== scope) : [...current, scope]);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');

    const form = event.currentTarget;
    const data = new FormData(form);
    const businessSlug = String(data.get('business') || '');
    const businessName = allPackages.find((business) => business.slug === businessSlug)?.name || businessSlug || 'Not specified';
    const leadEmail = String(data.get('email') || '');

    // See lib/leads.ts for why these field labels are capitalised this way.
    const payload = {
      _subject: `${wantsCallback ? 'Callback request' : 'New lead'} — ${businessName} (${tierParam || 'General enquiry'}) — ${SITE_TITLE}`,
      _replyto: leadEmail,
      _captcha: 'false',
      _template: 'table',
      Source: SITE_TITLE,
      'Request Type': wantsCallback ? 'Callback requested — phone preferred' : 'Quote request',
      Name: String(data.get('name') || ''),
      Company: String(data.get('company') || ''),
      Email: leadEmail,
      Phone: String(data.get('phone') || ''),
      'Business Type': businessName,
      Package: tierParam || 'Not specified',
      'Selected Items': selectedItems.length > 0 ? selectedItems.join(', ') : 'None',
      'Working Towards': selectedScopes.length > 0 ? selectedScopes.join(', ') : 'Not specified',
      Details: String(data.get('details') || ''),
      'Package Summary': packageSummary || 'No package pre-selected',
    };

    setSending(true);
    try {
      await sendLead(payload);
      // Only after the lead is accepted — never on page load.
      trackLeadConversion(wantsCallback ? 'quote-form-callback' : 'quote-form');
      setSent(true);
    } catch {
      // Delivery failed — keep the lead recoverable rather than losing it.
      setFallbackHref(buildLeadMailto(payload));
      setError('We could not send that automatically. Please email your brief to us instead, or call 1300 15 16 16.');
    } finally {
      setSending(false);
    }
  };

  return <main className="quote-page"><header className="package-nav"><div className="container"><Link href="/" className="logo"><span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b></Link><Link className="text-link" href="/"><ArrowLeft size={16} /> Back home</Link></div></header><div className="container quote-layout"><div className="quote-intro"><p className="eyebrow">Get a solution</p><h1 className="display">Start with the situation. We will help shape the whole picture.</h1><p className="lede">This is a consultation brief, not a product order. Tell us what your business is becoming and we will come back with a practical scope for the brand around it.</p><div className="quote-note"><Check size={18} /><span>{siteContent.proofPoints.slice(0, 4).join(' · ')}</span></div></div>{sent ? <div className="quote-success"><Check size={34} /><p className="eyebrow">{wantsCallback ? 'Callback requested' : 'Conversation started'}</p><h2>{wantsCallback ? 'Thanks. We will call you back.' : 'Thanks. We have your starting point.'}</h2><p>{wantsCallback ? `Our team will call you on the number you provided during business hours. In a hurry? Call ${siteContent.contact.phone}.` : 'Our team will review the situation and be in touch to talk through the right solution.'}</p><Link className="btn btn-secondary" href="/">Back to Quick Signage</Link></div> : <form className="quote-form" action={FORMSUBMIT_ENDPOINT.replace('/ajax/', '/')} method="POST" onSubmit={submit}>{wantsCallback && <div className="quote-package-summary quote-callback-note"><Phone size={16} /><div><strong>Callback requested</strong><p>Leave your number below and the team will call you back during business hours ({siteContent.contact.hours.split('.')[0]}). Prefer to talk now? Call <a href={`tel:${siteContent.contact.phone.replaceAll(' ', '')}`}>{siteContent.contact.phone}</a>.</p></div></div>}{packageSummary && <div className="quote-package-summary"><Check size={16} /><div><strong>{isCustomTier ? 'Your customized package' : `${tierLabel} package selected`}</strong><p>{packageSummary}</p>{isCustomTier && selectedItems.length > 0 && <ul>{selectedItems.map((item) => <li key={item}>{item}</li>)}</ul>}</div></div>}<input type="hidden" name="_captcha" value="false" /><input type="hidden" name="_subject" value={`New lead — ${SITE_TITLE}`} /><input type="hidden" name="_template" value="table" /><input type="hidden" name="tier" value={tierParam} /><input type="hidden" name="items" value={itemsParam} /><label>Which business situation are you in?<select name="business" defaultValue={businessParam}><option value="">Choose a package direction</option>{allPackages.map((business) => <option value={business.slug} key={business.slug}>{business.name}</option>)}<option value="custom">I am not sure yet</option></select></label><fieldset><legend>What are you working towards?</legend><div className="service-options">{solutionScopes.map((scope) => <label className={selectedScopes.includes(scope) ? 'selected' : ''} key={scope}><input type="checkbox" name="working_towards" value={scope} checked={selectedScopes.includes(scope)} onChange={() => toggleScope(scope)} />{scope}</label>)}</div></fieldset><label>Tell us about the business and what needs to change<textarea name="details" rows={6} defaultValue={packageSummary} placeholder="We are opening, refreshing, expanding, or preparing for something new..." required /></label><div className="form-row"><label>Your name<input name="name" required /></label><label>Business name<input name="company" required /></label></div><div className="form-row"><label>Email<input type="email" name="email" required /></label><label>Phone<input type="tel" name="phone" required /></label></div>{error && <p className="quote-form-error">{error}{fallbackHref && <> <a href={fallbackHref}>Email my brief</a></>}</p>}<button className="btn btn-primary" type="submit" disabled={sending}>{sending ? 'Sending…' : <>Start the conversation <ArrowRight size={16} /></>}</button><p className="form-footnote">Your brief stays with Quick Signage. We coordinate specialist production behind the scenes when your solution needs it.</p></form>}</div></main>;
}

export default function QuotePage() { return <Suspense fallback={<main className="quote-page"><div className="container quote-layout"><p>Loading your consultation brief...</p></div></main>}><SolutionForm /></Suspense>; }
