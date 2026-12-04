import SafeImage from './SafeImage.jsx';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { activeSeasonalOffer } from '../lib/content.js';

export default function Toast() {
  const { t, lang } = useLang();
  const { toast, dismissToast, topOffer } = useStore();
  const seasonal = activeSeasonalOffer(lang);
  const off = seasonal?.percent || topOffer.percent;

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(dismissToast, 3600);
    return () => clearTimeout(timer);
  }, [toast, dismissToast]);

  if (!toast) return null;
  return (
    <div className="toast" key={toast.id} role="status">
      {toast.img && <SafeImage src={toast.img} alt="" />}
      <div className="toast__body">
        <strong><span className="toast__check" aria-hidden="true">✓</span> {toast.text}</strong>
        {off > 0 && <small>{t('fx.offerTitle', { off })} · {seasonal ? (seasonal.title || t('seasonal.label')) : t('fx.firstOrder')}</small>}
        <Link to="/cart" onClick={dismissToast}>{t('fx.viewCart')} →</Link>
      </div>
      <button className="toast__close" onClick={dismissToast} aria-label={t('fx.close')}>×</button>
      <span className="toast__timer" aria-hidden="true" />
    </div>
  );
}
