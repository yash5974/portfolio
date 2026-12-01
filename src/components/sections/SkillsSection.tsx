import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { skillGroups } from '../../data/portfolioData';

export function SkillsSection() {
  return <section id="skills" className="section section-muted section-anchor"><div className="container"><SectionHeading eyebrow="My toolkit" title="Technical skills" description="Technologies and tools I've worked with across frontend, backend, and data-focused development." /><div className="skills-grid">{skillGroups.map((group, index) => <Reveal key={group.title} delay={(index % 3) * 0.06}><article className="skill-card"><h3>{group.title}</h3><div className="skill-tags">{group.skills.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}</div></article></Reveal>)}</div></div></section>;
}
