import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { fadeIn, transitions } from '../utils/animations';

export default function Hero() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <section className="pt-20 md:pt-24 pb-12 md:pb-16 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={transitions.gentle}
          className={`text-4xl md:text-5xl lg:text-6xl font-bold leading-tight ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}
        >
          hi, shawn here
        </motion.h1>
      </div>
    </section>
  );
}
