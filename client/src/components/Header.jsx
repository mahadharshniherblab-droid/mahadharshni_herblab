import { productNote } from '../lib/product-notes.js';
import SafeImage from './SafeImage.jsx';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { isSectionRoute } from '../lib/sections.js';
import { PRODUCT_CONTENT, PRODUCT_ORDER } from '../data/products.js';
import ThemeToggle from './ThemeToggle.jsx';
import Logo from './Logo.jsx';

const LINKS = [
  { to: '/', key: 'home', sections: ['home'] },
  { to: '/offers', key: 'offers', sections: ['seasonal-offer'] },
  { to: '/shop', key: 'shop', sections: ['shop'] },
  { to: '/ingredients', key: 'ingredients', sections: ['ingredients'] },
  { to: '/about', key: 'about', sections: ['about'] },
  { to: '/contact', key: 'contact', sections: ['contact'] }
];

export default function Header() {
  const { t, lang, setLang, languages } = useLang();
  const { cartCount } = useStore();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const adminRef = useRef(null);
  const [langOpen, setLangOpen] = useState(false);
  const langRef = useRef(null);
  const [section, setSection] = useState('home');
  const [bump, setBump] = useState(false);
  const firstCount = useRef(true);
  const close = () => setOpen(false);
  const onePage = isSectionRoute(pathname);
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const searchInput = useRef(null);
  const closeSearch = () => { setSearchOpen(false); setQuery(''); };
  // Opening search closes the other menus, so only one panel is ever open.
  const toggleSearch = () => {
    setOpen(false);
    setLangOpen(false);
    setAdminOpen(false);
    setSearchOpen((isOpen) => !isOpen);
  };

  // Highlight the menu item for whichever section is on screen
  useEffect(() => {
    if (!onePage) return;
    const ids = ['home', 'seasonal-offer', 'about', 'shop', 'ingredients', 'contact'];
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setSection(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    const t0 = setTimeout(() => ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); }), 50);
    return () => { clearTimeout(t0); io.disconnect(); };
  }, [onePage, pathname]);

  // Close the owner menu on an outside click or Escape
  useEffect(() => {
    if (!adminOpen) return;
    const onDown = (event) => { if (!adminRef.current?.contains(event.target)) setAdminOpen(false); };
    const onKey = (event) => { if (event.key === 'Escape') setAdminOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [adminOpen]);

  // Close the language menu on an outside click or Escape
  useEffect(() => {
    if (!langOpen) return;
    const onDown = (event) => { if (!langRef.current?.contains(event.target)) setLangOpen(false); };
    const onKey = (event) => { if (event.key === 'Escape') setLangOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [langOpen]);

  // Bounce the cart icon whenever something is added
  useEffect(() => {
    if (firstCount.current) { firstCount.current = false; return; }
    setBump(true);
    const timer = setTimeout(() => setBump(false), 650);
    return () => clearTimeout(timer);
  }, [cartCount]);

  // Focus the search box as soon as the search opens
  useEffect(() => {
    if (!searchOpen) return;
    const timer = setTimeout(() => searchInput.current?.focus(), 30);
    return () => clearTimeout(timer);
  }, [searchOpen]);

  // Close the search on Escape or a click outside it
  useEffect(() => {
    if (!searchOpen) return;
    const onDown = (event) => {
      if (!event.target.closest?.('.search-panel, .search-btn, .nav__search')) closeSearch();
    };
    const onKey = (event) => { if (event.key === 'Escape') closeSearch(); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [searchOpen]);

  const isActive = (link) => (onePage ? link.sections.includes(section) : false);

  // Match the typed words against the product name, type, tagline, summary and benefits.
  const q = query.trim().toLowerCase();
  const words = q.split(/\s+/).filter(Boolean);
  const searchResults = q
    ? PRODUCT_ORDER.map((id) => {
        const product = PRODUCT_CONTENT[id];
        const c = product[lang] ?? product.en;
        const e = product.en ?? {};
        const haystack = [c.name, c.type, c.tagline, c.short, e.name, e.type, ...(c.benefits ?? [])]
          .filter(Boolean).join(' ').toLowerCase();
        return words.every((word) => haystack.includes(word)) ? { id, product, c } : null;
      }).filter(Boolean)
    : [];

  // Enter opens the first match, so the box works without reaching for the mouse.
  const submitSearch = (event) => {
    event.preventDefault();
    const first = searchResults[0];
    if (!first) return;
    navigate(`/product/${first.product.slug}`);
    closeSearch();
  };

  return (
    <header className="header">
      <div className="container header__inner">
        <Link to="/" className="brand" onClick={close}>
          <Logo size={52} className="logo--spin" />
          <span className="brand__text">
            <strong>Mahadharshni</strong>
            <small>Herblab</small>
          </span>
        </Link>

        <nav className={`nav ${open ? 'nav--open' : ''}`} aria-label={t('header.mainNav')}>
          {LINKS.map((link, i) => (
            <Link key={link.key} to={link.to} onClick={close} style={{ '--i': i }}
              className={isActive(link) ? 'active' : undefined} aria-current={isActive(link) ? 'page' : undefined}>
              {t('nav.' + link.key)}
            </Link>
          ))}

          {/* Phones keep the header row short: theme, language and admin live in this menu */}
          <div className="nav__tools">
            <ThemeToggle row />
            <div className="nav__tool-row">
              <span className="nav__tool-label">{t('header.language')}</span>
              <select
                className="nav__lang-select"
                value={lang}
                aria-label={t('header.language')}
                onChange={(event) => { setLang(event.target.value); close(); }}
              >
                {languages.map((l) => (
                  <option key={l.code} value={l.code}>{l.short} · {l.label}</option>
                ))}
              </select>
            </div>
            <Link to="/admin" className="nav__admin" onClick={close}>{t('header.adminLogin')}</Link>
          </div>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className={'search-btn' + (searchOpen ? ' is-open' : '')}
            aria-label={t('header.search')}
            aria-expanded={searchOpen}
            aria-controls="site-search"
            onClick={toggleSearch}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
            </svg>
          </button>

          <div className="lang-menu-wrap" ref={langRef}>
            <button
              type="button"
              className={'lang-btn' + (langOpen ? ' is-open' : '')}
              aria-label={t('header.language')}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              onClick={() => setLangOpen((isOpen) => !isOpen)}
            >
              {languages.find((l) => l.code === lang)?.short}
            </button>
            {langOpen && (
              <div className="lang-menu" role="listbox">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    type="button"
                    role="option"
                    aria-selected={l.code === lang}
                    className={'lang-menu__item' + (l.code === lang ? ' is-active' : '')}
                    onClick={() => { setLang(l.code); setLangOpen(false); }}
                  >
                    {l.short} · {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <ThemeToggle />

          <Link to="/cart" className={'cart-btn' + (bump ? ' cart-btn--bump' : '') + (pathname === '/cart' ? ' active' : '')} aria-label={t('nav.cart')} onClick={close}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />
            </svg>
            {cartCount > 0 && <span className="cart-btn__count" key={cartCount}>{cartCount}</span>}
          </Link>

          {/* Owner / admin login: the three dots open a small menu */}
          <div className="admin-menu-wrap" ref={adminRef}>
            <button
              type="button"
              className={'admin-btn' + (adminOpen ? ' is-open' : '')}
              title={t('header.ownerLoginTitle')}
              aria-label={t('header.ownerLoginTitle')}
              aria-haspopup="menu"
              aria-expanded={adminOpen}
              onClick={() => setAdminOpen((isOpen) => !isOpen)}
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <circle cx="12" cy="5" r="1.9" /><circle cx="12" cy="12" r="1.9" /><circle cx="12" cy="19" r="1.9" />
              </svg>
            </button>
            {adminOpen && (
              <div className="admin-menu" role="menu">
                <Link
                  to="/admin"
                  role="menuitem"
                  className="admin-menu__item"
                  onClick={() => { setAdminOpen(false); close(); }}
                >
                  <span className="admin-menu__title">{t('header.ownerLogin')}</span>
                  <small className="muted">{t('header.ownerLoginDesc')}</small>
                </Link>
              </div>
            )}
          </div>

          <button className={'menu-btn' + (open ? ' is-open' : '')} onClick={() => setOpen((o) => !o)} aria-label={t('header.menu')} aria-expanded={open}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="search-panel" id="site-search">
          <div className="search-panel__inner">
            <form className="search-field" role="search" onSubmit={submitSearch}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={searchInput}
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={(event) => { if (event.key === 'Enter') submitSearch(event); }}
                placeholder={t('header.searchPlaceholder')}
                aria-label={t('header.search')}
                autoComplete="off"
              />
              <button type="button" className="search-close" onClick={closeSearch} aria-label={t('header.closeSearch')}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </form>

            {!q ? (
              <p className="search-panel__note">{t('header.searchHint')}</p>
            ) : searchResults.length === 0 ? (
              <p className="search-panel__note">{t('header.searchEmpty', { q: query.trim() })}</p>
            ) : (
              <ul className="search-results">
                {searchResults.map(({ id, product, c }) => {
                  const img = product.cardImage || product.images?.[lang] || product.images?.en;
                  const meta = [c.type, productNote(product, 'size', lang)].filter(Boolean).join(' · ');
                  return (
                    <li key={id}>
                      <Link to={`/product/${product.slug}`} className="search-result" onClick={closeSearch}>
                        {img && <SafeImage src={img} alt="" loading="lazy" />}
                        <span className="search-result__text">
                          <strong>{c.name}</strong>
                          {meta && <small>{meta}</small>}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
