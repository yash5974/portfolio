import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Code2 } from 'lucide-react';
import { useState } from 'react';
import { navigation, personalInfo } from '../../data/portfolioData';
import { useActiveSection } from '../../hooks/useActiveSection';
import { scrollToSection } from '../../utils/navigation';

const sectionIds = navigation.map((item) => item.href.slice(1));
import { ThemeToggle } from '../common/ThemeToggle';

interface NavbarProps { theme: 'dark' | 'light'; onThemeToggle: () => void; }
export function Navbar({ theme, onThemeToggle }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const navigate = (id: string) => { scrollToSection(id); setMenuOpen(false); };
  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <button className="brand" type="button" onClick={() => navigate('home')} aria-label="Go to home"><span className="brand-mark"><Code2 size={19} /></span><span>{personalInfo.fullName === 'Your Name' ? 'Portfolio' : personalInfo.fullName}</span><b>.</b></button>
        <div className="desktop-nav">{navigation.map((item) => <button key={item.href} className={`nav-link ${active === item.href.slice(1) ? 'active' : ''}`} onClick={() => navigate(item.href.slice(1))} type="button">{item.label}</button>)}</div>
        <div className="nav-actions"><ThemeToggle theme={theme} onToggle={onThemeToggle} /><button className="icon-button mobile-menu-button" type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button></div>
        <AnimatePresence>{menuOpen && <motion.div id="mobile-navigation" className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.22 }}><div>{navigation.map((item) => <button key={item.href} type="button" className={`mobile-nav-link ${active === item.href.slice(1) ? 'active' : ''}`} onClick={() => navigate(item.href.slice(1))}>{item.label}</button>)}</div></motion.div>}</AnimatePresence>
      </nav>
    </header>
  );
}
