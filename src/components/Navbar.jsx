import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, FileText, Github, Linkedin, Twitter, Mail, Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const navItems = [
  { icon: Home, label: 'Home', href: '#', scroll: () => window.scrollTo({ top: 0, behavior: 'smooth' }) },
  { icon: FileText, label: 'Work', href: '#projects', scroll: () => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) },
  { icon: Github, label: 'GitHub', href: 'https://github.com/shawnlasrado20', external: true },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shawn-lasrado-a1103125a/', external: true },
  { icon: Twitter, label: 'X', href: 'https://x.com/shawncoding', external: true },
  { icon: Mail, label: 'Email', href: 'mailto:lasradoshawn2004@gmail.com', external: true },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY < 100) {
        setActiveSection('');
      } else {
        const sections = ['about', 'projects', 'contact'];
        const current = sections.find(section => {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            return rect.top <= 150 && rect.bottom >= 0;
          }
          return false;
        });
        setActiveSection(current || '');
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = (item) => {
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else if (item.scroll) {
      item.scroll();
    }
  };

  const isDark = theme === 'dark';

  return (
    <motion.nav
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50"
    >
      <div className={`flex items-center gap-2 px-4 py-3 rounded-full backdrop-blur-md border shadow-sm ${
        isDark 
          ? 'bg-gray-900/80 border-gray-800/50' 
          : 'bg-white/80 border-gray-200/50'
      }`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          const sectionId = item.href.replace('#', '');
          const isActive = sectionId === '' 
            ? window.scrollY < 100 
            : activeSection === sectionId;
          
          return (
            <motion.button
              key={item.label}
              onClick={() => handleClick(item)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className={`p-2.5 rounded-full transition-colors ${
                isActive
                  ? isDark
                    ? 'bg-gray-800 text-gray-100'
                    : 'bg-gray-100 text-gray-900'
                  : isDark
                    ? 'text-gray-400 hover:text-gray-200'
                    : 'text-gray-600 hover:text-gray-900'
              }`}
              aria-label={item.label}
            >
              <Icon className="w-5 h-5" />
            </motion.button>
          );
        })}
        
        <div className={`w-px h-6 mx-1 ${
          isDark ? 'bg-gray-700' : 'bg-gray-300'
        }`} />
        
        <motion.button
          onClick={toggleTheme}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className={`p-2.5 rounded-full transition-colors ${
            isDark
              ? 'text-gray-400 hover:text-gray-200'
              : 'text-gray-600 hover:text-gray-900'
          }`}
          aria-label="Toggle theme"
        >
          {isDark ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </motion.button>
      </div>
    </motion.nav>
  );
}
