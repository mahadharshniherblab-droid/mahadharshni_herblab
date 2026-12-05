import { createContext, useContext, useEffect, useMemo } from 'react';
import { translations } from '../i18n/translations.js';

// The site is English-only now - there is no language switcher and no other
// language is ever selected. `t()` is kept as the one interface every component
// already uses to read UI text, so none of them needed to change.
const LangContext = createContext(null);

function lookup(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

export function LangProvider({ children }) {
  const lang = 'en';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
  }, []);

  const value = useMemo(() => {
    // t('cart.offerNote', { cap: 1 }) -> the string with {placeholders} filled.
    const t = (key, vars) => {
      let s = lookup(translations.en, key) ?? key;
      if (typeof s === 'string' && vars) {
        s = s.replace(/\{(\w+)\}/g, (_, v) => (vars[v] ?? `{${v}}`));
      }
      return s;
    };
    return { lang, t };
  }, []);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
