import { BriefcaseBusiness } from 'lucide-react';
import { experience } from '../../data/portfolioData';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

export function ExperienceSection() {
  return <section id="experience" className="section section-anchor"><div className="container"><SectionHeading eyebrow="Where I've worked" title="Professional experience" description="Experience building and maintaining full-stack products and integrations." /><div className="timeline">{experience.map((item, index) => <Reveal key={`${item.company}-${item.period}`} delay={index * 0.08}><article className="experience-card"><div className="timeline-marker"><BriefcaseBusiness size={17} /></div><div className="experience-top"><div><h3>{item.company}</h3><p className="experience-role">{item.role}</p></div><span className={`period ${item.current ? 'period-current' : ''}`}>{item.period}</span></div><ul className="detail-list">{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article></Reveal>)}</div></div></section>;
}
