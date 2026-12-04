import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { activeSeasonalOffer } from '../lib/content.js';

export default function OfferBar() {
  const { t, lang } = useLang();
  const { topOffer } = useStore();
  const seasonal = activeSeasonalOffer(lang);
  const off = seasonal?.percent || topOffer.percent;
  if (!off && !seasonal) return null;
  const tag = t('fx.offerTitle', { off });
  // A posted seasonal offer leads the bar; otherwise it falls back to the first-order discount.
  const text = seasonal ? (seasonal.title || t('seasonal.label')) : t('fx.firstOrder');
  return (
    <div className="offer-bar" role="note">
      <div className="offer-bar__inner">
        <span className="offer-bar__leaf" aria-hidden="true">🌿</span>
        <span className="offer-bar__tag">{tag}</span>
        <span className="offer-bar__text">{text}</span>
        <span className="offer-bar__off" aria-hidden="true">{tag}</span>
        <Link to={seasonal ? '/offers' : '/shop'} className="offer-bar__cta">{t('fx.cta')} <span aria-hidden="true">→</span></Link>
      </div>
    </div>
  );
}
