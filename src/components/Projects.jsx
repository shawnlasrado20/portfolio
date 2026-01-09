import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../contexts/ThemeContext';
import { fetchUserRepos, processRepos } from '../utils/github';
import { enhanceProject, curateGenAIProjects, shouldExcludeProject, hasValidDescription } from '../utils/projectUtils';
import { swipifyProject } from '../data/projects';
import ProjectDetail from './ProjectDetail';
import { fadeIn, transitions, viewport } from '../utils/animations';

export default function Projects() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    async function loadProjects() {
      setLoading(true);
      try {
        const repos = await fetchUserRepos();
        const categorized = await processRepos(repos);
        
        const enhancedGenAI = categorized.genaiMl
          .map(enhanceProject)
          .filter(p => !shouldExcludeProject(p) && hasValidDescription(p));
        const curatedGenAI = curateGenAIProjects(enhancedGenAI);
        
        setProjects(curatedGenAI);
      } catch (error) {
        console.error('Error loading projects:', error);
      } finally {
        setLoading(false);
      }
    }
    loadProjects();
  }, []);

  if (selectedProject) {
    return (
      <ProjectDetail
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    );
  }

  return (
    <motion.section
      id="projects"
      className="py-12 md:py-16 px-6"
      initial={fadeIn.initial}
      whileInView={fadeIn.animate}
      viewport={viewport}
      transition={transitions.gentle}
    >
      <div className="max-w-2xl mx-auto">
        <h2 className={`text-2xl md:text-3xl font-normal mb-8 md:mb-12 ${
          isDark ? 'text-gray-100' : 'text-gray-900'
        }`}>work</h2>

        {/* Featured: Swipify */}
        <motion.div
          initial={fadeIn.initial}
          whileInView={fadeIn.animate}
          viewport={viewport}
          transition={transitions.gentle}
          className="mb-12 md:mb-16"
        >
          <div className={`mb-3 text-sm ${
            isDark ? 'text-gray-500' : 'text-gray-400'
          }`}>featured</div>
          <motion.h3
            onClick={() => {
              if (swipifyProject.liveUrl) {
                window.open(swipifyProject.liveUrl, '_blank', 'noopener,noreferrer');
              } else {
                setSelectedProject(swipifyProject);
              }
            }}
            whileHover={{ x: 4 }}
            className={`text-2xl md:text-3xl font-normal mb-4 cursor-pointer inline-block transition-colors ${
              isDark 
                ? 'text-gray-100 hover:text-gray-300' 
                : 'text-gray-900 hover:text-gray-600'
            }`}
          >
            {swipifyProject.name}
          </motion.h3>
          <p className={`text-lg mb-3 leading-relaxed ${
            isDark ? 'text-gray-400' : 'text-gray-600'
          }`}>
            {swipifyProject.problem}
          </p>
          <p className={`text-base leading-relaxed ${
            isDark ? 'text-gray-500' : 'text-gray-500'
          }`}>
            {swipifyProject.whyAI}
          </p>
          <div className={`mt-4 text-sm ${
            isDark ? 'text-gray-500' : 'text-gray-400'
          }`}>
            in progress
          </div>
        </motion.div>

        {/* Other Projects Grid */}
        {loading ? (
          <p className={`text-sm ${
            isDark ? 'text-gray-500' : 'text-gray-400'
          }`}>loading projects...</p>
        ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-12">
            {projects.map((project) => (
              <motion.div
                key={project.id}
                initial={fadeIn.initial}
                whileInView={fadeIn.animate}
                viewport={viewport}
                transition={transitions.gentle}
                onClick={() => setSelectedProject(project)}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer group"
              >
                <h3 className={`text-xl font-normal mb-2 transition-colors ${
                  isDark 
                    ? 'text-gray-100 group-hover:text-gray-300' 
                    : 'text-gray-900 group-hover:text-gray-600'
                }`}>
                  {project.displayName || project.name}
                </h3>
                <p className={`leading-relaxed ${
                  isDark ? 'text-gray-400' : 'text-gray-600'
                }`}>
                  {project.description || 'project details coming soon.'}
                </p>
                {project.topics && project.topics.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className={`text-xs px-2 py-1 rounded ${
                          isDark 
                            ? 'bg-gray-800 text-gray-400' 
                            : 'bg-gray-100 text-gray-600'
                        }`}
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        ) : null}

        {/* Link to GitHub */}
        <motion.div
          initial={fadeIn.initial}
          whileInView={fadeIn.animate}
          viewport={viewport}
          transition={transitions.gentle}
          className={`pt-8 border-t ${
            isDark ? 'border-gray-800' : 'border-gray-200'
          }`}
        >
          <a
            href="https://github.com/shawnlasrado20"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-sm transition-colors ${
              isDark 
                ? 'text-gray-500 hover:text-gray-300' 
                : 'text-gray-400 hover:text-gray-700'
            }`}
          >
            see more experiments on github →
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
