import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { fadeIn, transitions, viewport } from '../utils/animations';
import { Mail, Github, Linkedin, Twitter } from 'lucide-react';

const contactLinks = [
  { icon: Mail, label: 'Email', href: 'mailto:lasradoshawn2004@gmail.com' },
  { icon: Github, label: 'GitHub', href: 'https://github.com/shawnlasrado20' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/shawn-lasrado-a1103125a/' },
  { icon: Twitter, label: 'X', href: 'https://x.com/shawncoding' },
];

export default function Contact() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.section
      id="contact"
      className="py-12 md:py-16 px-6"
      initial={fadeIn.initial}
      whileInView={fadeIn.animate}
      viewport={viewport}
      transition={transitions.gentle}
    >
      <div className="max-w-2xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-normal mb-4 ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>let's connect & get in touch!</h2>
        <p className={`mb-8 leading-relaxed ${
          isDark ? 'text-gray-300' : 'text-gray-700'
        }`}>
          find me on these platforms
        </p>
        <div className="space-y-4">
          {contactLinks.map((link) => {
            const Icon = link.icon;
            return (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                whileHover={{ x: 4 }}
                className={`flex items-center gap-3 transition-colors ${
                  isDark 
                    ? 'text-gray-300 hover:text-gray-100' 
                    : 'text-gray-700 hover:text-gray-900'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.label}</span>
              </motion.a>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
