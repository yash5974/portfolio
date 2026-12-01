import type { ReactNode } from 'react';
import { Footer } from '../components/layout/Footer';
import { Navbar } from '../components/layout/Navbar';
import { useTheme } from '../hooks/useTheme';

interface MainLayoutProps { children: ReactNode; }
export function MainLayout({ children }: MainLayoutProps) {
  const { theme, toggleTheme } = useTheme();
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navbar theme={theme} onThemeToggle={toggleTheme} />{children}<Footer /></>;
}
