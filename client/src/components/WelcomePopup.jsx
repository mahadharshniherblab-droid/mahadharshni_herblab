import SafeImage from './SafeImage.jsx';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { activeSeasonalOffer } from '../lib/content.js';
import { MEDIA } from '../lib/media.js';
import { leafBurst } from '../lib/effects.js';

const KEY = 'mh-offer-popup-seen';

// Welcome pop-up, shown once per visit a few seconds after the intro. Leads with the
// seasonal offer when the owner has posted one; otherwise falls back to the
// first-order discount.
export default function WelcomePopup({ ready }) {
  const { t, lang } = useLang();
  const { topOffer, cartCount } = useStore();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const dialog = useRef(null);
  const [shown, setShown] = useState(() => {
    try { return !!sessionStorage.getItem(KEY); } catch { return true; }
  });
  const seasonal = activeSeasonalOffer(lang);
  const off = seasonal?.percent || topOffer.percent;

  useEffect(() => {
    if ((!off && !seasonal) || !ready || shown || pathname === '/cart' || cartCount > 0) return;
    const timer = setTimeout(() => {
      try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
      setShown(true);
      dialog.current?.showModal();
      const r = dialog.current?.getBoundingClientRect();
      if (r) leafBurst(r.left + r.width / 2, r.top + 40, 16);
    }, 2500);
    return () => clearTimeout(timer);
  }, [off, seasonal, ready, shown, pathname, cartCount]);

  const close = () => dialog.current?.close();
  const grab = () => { close(); navigate(seasonal ? '/offers' : '/shop'); };

  // Split the title into two fixed lines - the greeting on top, the brand
  // name on its own line - rather than letting it wrap wherever the box
  // happens to be narrow, so it always reads the same way on every screen.
  const title = t('fx.welcomeTitle');
  const BRAND = 'Mahadharshni Herblab';
  const brandAt = title.indexOf(BRAND);
  const titleLine1 = brandAt <= 0 ? BRAND : title.slice(0, brandAt).trim();
  const titleLine2 = brandAt < 0 ? '' : (brandAt === 0 ? title.slice(BRAND.length).trim() : BRAND);

  return (
    <dialog className="welcome" ref={dialog} aria-labelledby="welcome-title"
      onClick={(e) => { if (e.target === dialog.current) close(); }}>
      <div className="welcome__card">
        <button className="welcome__x" onClick={close} aria-label={t('fx.close')}>×</button>
        {off > 0 && <div className="welcome__badge"><span>{off}%</span><small>{t('fx.off')}</small></div>}
        <SafeImage className="welcome__logo" src={MEDIA + 'logo.png'} alt="" width="96" height="96" />
        <h2 id="welcome-title">
          {seasonal?.title || (<>
            {titleLine1}
            {titleLine2 && <><br />{titleLine2}</>}
          </>)}
        </h2>
        <p>
          {seasonal
            ? (seasonal.message || t('seasonal.label'))
            : <>{t('fx.firstOrder')} · {t('fx.offerTitle', { off })}</>}
        </p>
        <div className="welcome__actions">
          <button className="btn btn--gold btn--lg" onClick={grab}>{t('fx.welcomeCta')} →</button>
          <button className="link-btn" onClick={close}>{t('fx.welcomeLater')}</button>
        </div>
      </div>
    </dialog>
  );
}
