import { useEffect, useMemo, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Education from './pages/Education';
import Technology from './pages/Technology';
import Communication from './pages/Communication';
import Contact from './pages/Contact';
import NavBar from './components/NavBar';

const App = () => {
  const prefersDark = useMemo(() => {
    if (typeof window === 'undefined') {
      return false;
    }

    const storedTheme = window.localStorage.getItem('theme') as 'light' | 'dark' | null;

    if (storedTheme) {
      return storedTheme === 'dark';
    }

    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  }, []);

  const [theme, setTheme] = useState<'light' | 'dark'>(prefersDark ? 'dark' : 'light');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <Router>
      <div className="min-h-screen bg-sand-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
        <NavBar theme={theme} onThemeChange={setTheme} />
        <main className="mx-auto max-w-6xl px-4 pb-16 pt-20 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/educacion-prevencion" element={<Education />} />
            <Route path="/tecnologia-monitoreo" element={<Technology />} />
            <Route path="/comunicacion-emergencia" element={<Communication />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
