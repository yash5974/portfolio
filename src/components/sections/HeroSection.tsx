import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, Github, Linkedin, Sparkles } from 'lucide-react';
import { personalInfo } from '../../data/portfolioData';
import { scrollToSection } from '../../utils/navigation';

export function HeroSection() {
  const reduceMotion = useReducedMotion();
  return (
    <section id="home" className="hero-section section-anchor"><div className="hero-grid container">
      <motion.div className="hero-copy" initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion ? 0 : 0.7 }}>
        <div className="availability"><span className="availability-dot" /> Full-stack web development</div>
        <p className="hero-greeting">Hello, I'm</p><h1>{personalInfo.fullName}<span className="accent-dot">.</span></h1><h2>{personalInfo.title}</h2>
        <p className="hero-summary">{personalInfo.summary}</p>
        <div className="hero-actions"><button className="button button-primary" type="button" onClick={() => scrollToSection('projects')}>View Projects <ArrowRight size={17} /></button><button className="button button-secondary" type="button" onClick={() => scrollToSection('contact')}>Contact Me</button></div>
        <div className="hero-socials">{personalInfo.socials.github && <a href={personalInfo.socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={19} /></a>}{personalInfo.socials.linkedin && <a href={personalInfo.socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={19} /></a>}<span className="social-caption">Connect with me</span></div>
      </motion.div>
      <motion.div className="hero-art" initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: reduceMotion ? 0 : 0.8, delay: 0.12 }}><div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" /><div className="hero-code-card"><div className="code-card-top"><span /><span /><span /><small>developer.ts</small></div><div className="code-content"><p><span className="code-purple">const</span> developer = {'{'}</p><p className="code-indent">name: <span className="code-green">'MERN Developer'</span>,</p><p className="code-indent">focus: [</p><p className="code-indent code-indent-more"><span className="code-green">'Full-stack'</span>,</p><p className="code-indent code-indent-more"><span className="code-green">'API design'</span>,</p><p className="code-indent code-indent-more"><span className="code-green">'Integrations'</span></p><p className="code-indent">],</p><p className="code-indent">alwaysLearning: <span className="code-orange">true</span></p><p>{'}'};</p></div><div className="code-card-bottom"><Sparkles size={14} /> Building useful things, one commit at a time.</div></div><div className="floating-chip chip-react">React.js</div><div className="floating-chip chip-node">Node.js</div><div className="floating-chip chip-db">MongoDB</div></motion.div>
    </div><button className="scroll-cue" type="button" onClick={() => scrollToSection('about')}><span>Scroll to explore</span><ArrowDown size={15} /></button></section>
  );
}
