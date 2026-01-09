import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { fadeIn, transitions, viewport } from '../utils/animations';

export default function About() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <motion.section
      id="about"
      className="py-12 md:py-16 px-6"
      initial={fadeIn.initial}
      whileInView={fadeIn.animate}
      viewport={viewport}
      transition={transitions.gentle}
    >
      <div className="max-w-2xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-normal mb-8 ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>about</h2>
        <div className={`space-y-5 leading-relaxed ${
          isDark ? 'text-gray-300' : 'text-gray-700'
        }`}>
          <p>
            I learn by building things on the internet.
          </p>
          <p>
            Lately, I've been exploring how intelligent systems work. I'm experimenting with LangChain, LangGraph, and simple agent workflows. I enjoy building small automations and systems that turn ideas into something usable.
          </p>
          <p>
            The projects below reflect what I'm currently learning and exploring.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
