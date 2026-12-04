import { useEffect, useState } from 'react';
import { useLang } from '../context/LangContext.jsx';

const KEY = 'mh-theme';

const initialTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

export default function ThemeToggle({ row = false }) {
  const { t } = useLang();
  const [theme, setTheme] = useState(initialTheme);
  const dark = theme === 'dark';

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#121C14' : '#F7F1E6';
    try { localStorage.setItem(KEY, theme); } catch { /* ignore */ }
    // The shop header shows one of these on desktop and one in the phone menu, so keep them in step.
    window.dispatchEvent(new CustomEvent('mh-theme-change', { detail: theme }));
  }, [theme]);

  useEffect(() => {
    const sync = (event) => setTheme(event.detail);
    window.addEventListener('mh-theme-change', sync);
    return () => window.removeEventListener('mh-theme-change', sync);
  }, []);

  if (row) {
    return (
      <button
        type="button"
        className="theme-row"
        onClick={() => setTheme(dark ? 'light' : 'dark')}
        aria-pressed={dark}
      >
        {dark ? t('header.lightMode') : t('header.darkMode')}
      </button>
    );
  }

  return (
    <button
      type="button"
      className="theme-btn"
      onClick={() => setTheme(dark ? 'light' : 'dark')}
      aria-label={dark ? t('header.switchToLight') : t('header.switchToDark')}
      aria-pressed={dark}
      title={dark ? t('header.lightMode') : t('header.darkMode')}
    >
      {dark ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.6v2.2M12 19.2v2.2M2.6 12h2.2M19.2 12h2.2M5.4 5.4l1.6 1.6M17 17l1.6 1.6M18.6 5.4 17 7M7 17l-1.6 1.6" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20.2 14.6A8.2 8.2 0 0 1 9.4 3.8a8.4 8.4 0 1 0 10.8 10.8Z" />
        </svg>
      )}
    </button>
  );
}
