import Link from 'next/link';
import { ArrowRight, Mail, MapPin, Phone } from 'lucide-react';
import { siteContent } from '@/data/content';
import '../simple.css';
import '../quote/quote.css';
import './contact.css';

export default function ContactPage() {
  return <main className="simple-page"><header className="package-nav"><div className="container"><Link href="/" className="logo"><span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b></Link><Link className="text-link" href="/quote">Get a quote <ArrowRight size={16} /></Link></div></header><section className="simple-hero"><div className="container"><p className="eyebrow">Get your free signage quote</p><h1 className="display">Let’s make the next job easier.</h1><p className="lede">Whether it is a single shopfront sign or a full fleet wrap, the team handles the work in-house from design to installation. Fill in the brief or call directly for pricing and a free mockup.</p></div></section><section className="contact-body"><div className="container contact-grid"><div><p className="eyebrow">Contact details</p><h2 className="section-title">Talk to the team in Geelong.</h2></div><div className="contact-details"><a href={`tel:${siteContent.contact.phone.replaceAll(' ', '')}`}><Phone size={20} />{siteContent.contact.phone}</a><a href={`tel:${siteContent.contact.mobile.replaceAll(' ', '')}`}><Phone size={20} />{siteContent.contact.mobile}</a><a href={`mailto:${siteContent.contact.email}`}><Mail size={20} />{siteContent.contact.email}</a><span><MapPin size={20} />{siteContent.contact.address}</span><small>{siteContent.contact.hours}</small><Link className="btn btn-primary" href="/quote">Request a callback <ArrowRight size={16} /></Link></div></div></section></main>;
}
