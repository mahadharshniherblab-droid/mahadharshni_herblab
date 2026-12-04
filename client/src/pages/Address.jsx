import { useRef, useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { useStore } from '../context/StoreContext.jsx';
import { saveCheckout } from '../api.js';
import CheckoutSteps from '../components/CheckoutSteps.jsx';

export default function Address() {
  const { t } = useLang();
  const { cart } = useStore();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [details, setDetails] = useState(state?.customer ?? {});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const submission = useRef(state?.orderId);
  const submitting = useRef(false);

  async function submit(event) {
    event.preventDefault();
    if (submitting.current) return;
    submitting.current = true;
    setSaving(true);
    setError('');
    try {
      submission.current ??= crypto.randomUUID();
      const result = await saveCheckout({ orderId: submission.current, customer: details, items: cart });
      navigate('/payment', { state: { ...result, customer: details } });
    } catch (e) { setError(e.message); }
    finally { submitting.current = false; setSaving(false); }
  }

  if (!cart.length) return <Navigate to="/cart" replace />;
  return (
    <section className="section container address-page">
      <CheckoutSteps current="address" checkoutState={{ customer: details, orderId: submission.current }} disabled={saving} />
      <div className="address-page__content">
        <h1 className="checkout-page-title">{t('cart.address')}</h1>
        <div className="admin-card address-page__card">
            <form className="checkout-details" onSubmit={submit} aria-busy={saving}>
              {['name','phone','pincode','house','street','town','city','state'].map((key) => (
                <label key={key} className="admin-field">
                  {t(key === 'name' || key === 'phone' ? 'contact.' + key : 'cart.' + key)}
                  <input name={key} required type={key === 'phone' ? 'tel' : 'text'}
                    autoComplete={({name:'name',phone:'tel-national',pincode:'postal-code',house:'address-line1',street:'address-line2',town:'address-line3',city:'address-level2',state:'address-level1'})[key]}
                    inputMode={['phone','pincode'].includes(key) ? 'numeric' : 'text'}
                    pattern={key === 'phone' ? '[0-9]{10}' : key === 'pincode' ? '[1-9][0-9]{5}' : '.*\\S.*'}
                    maxLength={key === 'phone' ? 10 : key === 'pincode' ? 6 : 250}
                    value={details[key] ?? ''} onChange={e => setDetails({ ...details, [key]: e.target.value })} />
                </label>
              ))}
              <button className="btn btn--gold" disabled={saving}>{t('cart.toPayment')}</button>
              {error && <p className="admin-error" role="alert">{error}</p>}
            </form>
          <Link className="link-btn" to="/cart" state={{ customer: details, orderId: submission.current }}>{t('checkoutSteps.backToBag')}</Link>
        </div>
      </div>
    </section>
  );
}
