import { useState } from 'react';
import { adminSaveShippingSettings } from '../../api.js';

/** The real free-shipping threshold and fee used at checkout, and shown on the site. */
export default function ShippingSettingsEditor({ token, data, refresh, onExpired }) {
  const current = data.shippingSettings ?? { threshold: 1000, fee: 80 };

  const [threshold, setThreshold] = useState(String(current.threshold ?? 1000));
  const [fee, setFee] = useState(String(current.fee ?? 80));
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  async function save(event) {
    event.preventDefault();
    setBusy(true); setStatus(''); setError('');
    try {
      await adminSaveShippingSettings({ threshold: Number(threshold), fee: Number(fee) }, token);
      await refresh();
      setStatus('Shipping settings saved.');
    } catch (e) {
      if (e.status === 401) return onExpired();
      setError(e.message);
    } finally { setBusy(false); }
  }

  return (
    <div className="admin-panel">
      <h2 className="admin-h2">Shipping settings</h2>
      <p className="admin-hint">
        This is the real threshold used at checkout. Changing it here also updates the shipping
        line shown on the home page, the shop page and the cart, in all 4 languages. The note you
        type on each product (under "Shipping note") is separate — update that too if you want the
        wording on product pages to match.
      </p>

      <form className="admin-card" onSubmit={save}>
        <div className="admin-grid">
          <label className="admin-field">
            <span>Free shipping above (₹)</span>
            <input
              type="number" min="0" step="1"
              value={threshold}
              onChange={(e) => setThreshold(e.target.value)}
            />
          </label>
          <label className="admin-field">
            <span>Shipping fee below that (₹)</span>
            <input
              type="number" min="0" step="1"
              value={fee}
              onChange={(e) => setFee(e.target.value)}
            />
          </label>
        </div>

        <div className="admin-actions">
          <button className="btn btn--gold" disabled={busy}>{busy ? 'Saving…' : 'Save shipping settings'}</button>
          {status && <span className="admin-status">{status}</span>}
          {error && <span className="admin-error">{error}</span>}
        </div>
      </form>
    </div>
  );
}
