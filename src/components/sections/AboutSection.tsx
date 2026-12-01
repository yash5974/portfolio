import { Code2, Database, Layers3 } from 'lucide-react';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';

const highlights = [
  { icon: Code2, title: 'Frontend Development', text: 'Building responsive interfaces and component-driven experiences with React.' },
  { icon: Database, title: 'Backend Development', text: 'Developing REST APIs, authentication, authorization, and database workflows.' },
  { icon: Layers3, title: 'Full-stack Integration', text: 'Connecting services and third-party platforms into cohesive applications.' },
];
export function AboutSection() {
  return <section id="about" className="section section-anchor"><div className="container"><SectionHeading eyebrow="A little about me" title="Building across the stack" description="A practical approach to solving product and engineering problems." /><div className="about-layout"><Reveal className="about-copy"><p className="lead-copy">I'm a MERN Stack Developer with <strong>2.5 years of overall development experience</strong>, including 2 years of professional experience and 6 months of internship experience.</p><p>My experience spans frontend development with React.js and backend application development using Node.js, Express.js, and MongoDB. I've worked on REST API development, authentication, role-based access control, third-party API integrations, database management, and full-stack application development.</p><p>I enjoy understanding how the pieces of an application fit together—from a clear interface to dependable backend workflows.</p></Reveal><div className="highlight-list">{highlights.map(({ icon: Icon, title, text }, index) => <Reveal key={title} delay={index * 0.08}><article className="highlight-card"><span className="highlight-icon"><Icon size={21} /></span><div><h3>{title}</h3><p>{text}</p></div></article></Reveal>)}</div></div></div></section>;
}
