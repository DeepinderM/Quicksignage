import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { siteContent } from '@/data/content';
import '../simple.css';
import './faq.css';

export default function FaqPage() {
  return <main className="simple-page"><header className="package-nav"><div className="container"><Link href="/" className="logo"><span>QUICK</span><b>SIGN</b><i>A</i><b>GE</b></Link><Link className="text-link" href="/quote">Get a quote <ArrowRight size={16} /></Link></div></header><section className="simple-hero"><div className="container"><p className="eyebrow">Frequently asked questions</p><h1 className="display">Good work starts with clear files and clear expectations.</h1><p className="lede">Here are the practical details from the original Quick Signage guidance, brought into the new site.</p></div></section><section className="faq-body"><div className="container faq-layout"><div><p className="eyebrow">Artwork essentials</p><h2 className="section-title">A clean file makes a faster job.</h2></div><div className="faq-list">{Object.values(siteContent.artwork).map((item) => <p key={item}><span>+</span>{item}</p>)}{siteContent.faq.map((faq) => <details key={faq.question}><summary>{faq.question}<ChevronDown size={18} /></summary><p>{faq.answer}</p></details>)}</div></div></section></main>;
}
