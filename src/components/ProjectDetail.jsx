import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { swipifyProject } from '../data/projects';
import { fadeIn, transitions } from '../utils/animations';

export default function ProjectDetail({ project, onClose }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const isSwipify = project.id === 'swipify';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={transitions.gentle}
        className={`fixed inset-0 z-50 overflow-y-auto ${
          isDark ? 'bg-gray-950' : 'bg-white'
        }`}
      >
        <div className="max-w-2xl mx-auto px-6 py-12">
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={onClose}
            className={`flex items-center gap-2 mb-8 transition-colors text-sm ${
              isDark 
                ? 'text-gray-500 hover:text-gray-300' 
                : 'text-gray-400 hover:text-gray-700'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </motion.button>

          <motion.div
            initial={fadeIn.initial}
            animate={fadeIn.animate}
            transition={transitions.gentle}
          >
            <h1 className={`text-3xl md:text-4xl font-normal mb-6 ${
              isDark ? 'text-gray-100' : 'text-gray-900'
            }`}>{project.displayName || project.name}</h1>
            {project.status === 'wip' && (
              <p className={`text-sm mb-8 ${
                isDark ? 'text-gray-500' : 'text-gray-400'
              }`}>In progress</p>
            )}

            {isSwipify ? (
              <div className={`space-y-8 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <div>
                  <h2 className={`text-xl font-normal mb-3 ${
                    isDark ? 'text-gray-100' : 'text-gray-900'
                  }`}>What it is</h2>
                  <p>{project.description}</p>
                </div>

                <div>
                  <h2 className={`text-xl font-normal mb-3 ${
                    isDark ? 'text-gray-100' : 'text-gray-900'
                  }`}>Why it exists</h2>
                  <p>{project.problem}</p>
                </div>

                <div>
                  <h2 className={`text-xl font-normal mb-3 ${
                    isDark ? 'text-gray-100' : 'text-gray-900'
                  }`}>What I'm exploring</h2>
                  <p>{project.whyAI}</p>
                  {project.approach && (
                    <p className="mt-3">{project.approach}</p>
                  )}
                </div>
              </div>
            ) : (
              <div className={`space-y-6 leading-relaxed ${
                isDark ? 'text-gray-300' : 'text-gray-700'
              }`}>
                <p>{project.description || project.problem || 'Project details coming soon.'}</p>
                {project.approach && (
                  <div>
                    <h2 className={`text-xl font-normal mb-3 ${
                      isDark ? 'text-gray-100' : 'text-gray-900'
                    }`}>Approach</h2>
                    <p>{project.approach}</p>
                  </div>
                )}
                {project.outcome && (
                  <div>
                    <h2 className={`text-xl font-normal mb-3 ${
                      isDark ? 'text-gray-100' : 'text-gray-900'
                    }`}>Learnings</h2>
                    <p>{project.outcome}</p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
