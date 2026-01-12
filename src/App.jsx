import { useTheme } from './contexts/ThemeContext';
import { Analytics } from '@vercel/analytics/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';
import './App.css';

function App() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen transition-colors ${
      isDark ? 'bg-gray-950' : 'bg-white'
    }`}>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className={`py-12 px-6 border-t ${
        isDark ? 'border-gray-800' : 'border-gray-200'
      }`}>
        <div className={`max-w-2xl mx-auto text-center text-sm ${
          isDark ? 'text-gray-500' : 'text-gray-400'
        }`}>
          <p>© {new Date().getFullYear()} Shawn Lasrado</p>
        </div>
      </footer>
      <Analytics />
    </div>
  );
}

export default App;
