import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { fadeIn, transitions, viewport } from '../utils/animations';

const skills = [
  // AI & ML
  'Python',
  'LangChain',
  'LangGraph',
  'OpenAI',
  'Anthropic',
  'Vector DB',
  'RAG',
  // Automation
  'n8n',
  'FastAPI',
  // Frontend
  'React',
  'Next.js',
  'TypeScript',
  // Data & Backend
  'PostgreSQL',
  'MongoDB',
  'Docker',
  // Tools
  'Git',
  'GitHub',
];

export default function Skills() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  // Duplicate skills for seamless loop
  const duplicatedSkills = [...skills, ...skills, ...skills];

  return (
    <motion.section
      id="skills"
      className="py-12 md:py-16 px-6 overflow-hidden"
      initial={fadeIn.initial}
      whileInView={fadeIn.animate}
      viewport={viewport}
      transition={transitions.gentle}
    >
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={fadeIn.initial}
          whileInView={fadeIn.animate}
          viewport={viewport}
          transition={transitions.gentle}
          className={`text-2xl md:text-3xl font-normal mb-4 ${
            isDark ? 'text-gray-100' : 'text-gray-900'
          }`}
        >
          stack i use
        </motion.h2>
        <motion.p
          initial={fadeIn.initial}
          whileInView={fadeIn.animate}
          viewport={viewport}
          transition={{ ...transitions.gentle, delay: 0.1 }}
          className={`text-sm mb-8 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}
        >
          technologies i work with to build ai systems and automation workflows
        </motion.p>
        
        {/* Marquee Container */}
        <div className="overflow-hidden -mx-6 md:-mx-0">
          <motion.div
            className="flex gap-4"
            animate={{
              x: ['0%', '-33.333%'], // Move by one-third (since we have 3 copies)
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {duplicatedSkills.map((skill, index) => (
              <div
                key={`${skill}-${index}`}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap flex-shrink-0 ${
                  isDark
                    ? 'bg-gray-800 text-gray-300'
                    : 'bg-gray-100 text-gray-700'
                }`}
              >
                {skill}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
