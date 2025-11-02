import { NavLink } from 'react-router-dom';
import { Leaf, Waves } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import logo from '../../imgs/pngKUAIRA.png';

type NavBarProps = {
  theme: 'light' | 'dark';
  onThemeChange: (theme: 'light' | 'dark') => void;
};

const NavBar = ({ theme, onThemeChange }: NavBarProps) => {
  const navItems = [
    { label: 'Predicción', to: '/' },
    { label: 'Educación y prevención', to: '/educacion-prevencion' },
    { label: 'Tecnología y monitoreo', to: '/tecnologia-monitoreo' },
    { label: 'Comunicación de emergencia', to: '/comunicacion-emergencia' },
    { label: 'Contacto', to: '/contacto' }
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-lagoon-200/60 bg-white/70 shadow-sm backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <NavLink to="/" className="group flex items-center gap-2 text-lg font-semibold tracking-tight text-lagoon-900 dark:text-lagoon-100">
          <span className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl border border-lagoon-200 bg-white shadow-sm transition group-hover:scale-105 dark:border-slate-800">
            <img src={logo} alt="KUAIRA" className="h-full w-full object-contain" />
          </span>
          KUAIRA
        </NavLink>
        <nav className="flex flex-1 items-center justify-end gap-5">
          <ul className="hidden items-center gap-4 text-sm font-medium text-slate-600 md:flex dark:text-slate-200">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }: { isActive: boolean }) =>
                    `inline-flex items-center rounded-full px-3 py-1 transition ${
                      isActive
                        ? 'bg-lagoon-500/90 text-white shadow-sm'
                        : 'text-slate-600 hover:bg-lagoon-100/70 hover:text-lagoon-800 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 rounded-full bg-lagoon-600 px-3 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-lagoon-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lagoon-500 dark:bg-lagoon-500 dark:hover:bg-lagoon-400"
          >
            <Leaf size={16} />
            Alerta Comunitaria
          </a>
          <ThemeToggle theme={theme} onToggle={onThemeChange} />
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
