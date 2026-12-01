import { ArrowUp, Code2 } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/navigation';

export function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><button className="brand footer-brand" type="button" onClick={() => scrollToSection('home')}><span className="brand-mark"><Code2 size={18} /></span><span>{personalInfo.fullName === 'Your Name' ? 'Portfolio' : personalInfo.fullName}</span><b>.</b></button><p>Designed and built with React, TypeScript &amp; care.</p><button className="back-top" type="button" onClick={() => scrollToSection('home')} aria-label="Back to top"><ArrowUp size={17} /></button></div></footer>;
}
