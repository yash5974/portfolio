import { ArrowUpRight, Github, Globe2 } from 'lucide-react';
import { projects } from '../../data/portfolioData';
import { Reveal } from '../common/Reveal';
import { SectionHeading } from '../common/SectionHeading';
import { ProjectVisual } from '../common/ProjectVisual';

export function ProjectsSection() {
  return <section id="projects" className="section section-muted section-anchor"><div className="container"><SectionHeading eyebrow="Selected work" title="Projects I've built" description="A closer look at applications and engineering workflows I've worked on." /><div className="projects-grid">{projects.map((project, index) => <Reveal key={project.id} delay={index * 0.1}><article className="project-card"><ProjectVisual variant={project.visual} /><div className="project-content"><div className="project-heading"><div><span className="project-period">{project.period}</span><h3>{project.name}</h3></div><span className="project-number">0{index + 1}</span></div><p className="project-description">{project.description}</p><ul className="detail-list project-bullets">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul><div className="project-tags">{project.technologies.map((technology) => <span key={technology}>{technology}</span>)}</div><div className="project-links">{project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noreferrer"> <Globe2 size={16} /> Live demo <ArrowUpRight size={14} /></a>}{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={16} /> Repository <ArrowUpRight size={14} /></a>}{!project.liveDemoUrl && !project.githubUrl && <span className="links-pending">Project links will be added soon</span>}</div></div></article></Reveal>)}</div></div></section>;
}
