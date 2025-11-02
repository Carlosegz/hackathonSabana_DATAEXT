import { MoonStar, Sun } from 'lucide-react';

type ThemeToggleProps = {
  theme: 'light' | 'dark';
  onToggle: (theme: 'light' | 'dark') => void;
};

const ThemeToggle = ({ theme, onToggle }: ThemeToggleProps) => {
  const nextTheme = theme === 'light' ? 'dark' : 'light';

  return (
    <button
      type="button"
      onClick={() => onToggle(nextTheme)}
      className="inline-flex items-center gap-2 rounded-full border border-lagoon-400/40 bg-white/70 px-3 py-1 text-sm font-semibold text-lagoon-800 shadow-sm transition hover:bg-lagoon-100/60 dark:border-lagoon-300/40 dark:bg-slate-900/60 dark:text-lagoon-100"
      aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
    >
      {theme === 'light' ? <MoonStar size={16} /> : <Sun size={16} />}
      <span className="hidden sm:inline">{theme === 'light' ? 'Modo oscuro' : 'Modo claro'}</span>
    </button>
  );
};

export default ThemeToggle;
