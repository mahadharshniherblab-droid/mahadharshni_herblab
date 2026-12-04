import { useLocation } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { getShippingSettings } from '../lib/content.js';
import { PRODUCT_ORDER } from '../data/products.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Shop({ embedded = false }) {
  const Heading = embedded ? 'h2' : 'h1';
  const { t, lang } = useLang();
  // The standalone shop page leaves the product description out; the home page keeps it.
  const standalone = useLocation().pathname === '/shop';
  return (
    <section className={'section shop-section' + (standalone ? ' shop-section--page' : '')} id="shop">
      <div className="container">
        <Heading className="section__title" data-reveal="">{t('home.productsTitle')}</Heading>
        <p className="shipping-note shop-shipping" data-reveal="">{t('shippingPolicy', { threshold: getShippingSettings().threshold.toLocaleString('en-IN'), fee: getShippingSettings().fee }).split(' | ').map((line, index) => <span className="shop-shipping-line" key={index}>{index > 0 && <span className="shop-shipping-divider" aria-hidden="true"> | </span>}{line}</span>)}</p>
        <div className="grid">
          {PRODUCT_ORDER.map((id, i) => <ProductCard key={id} id={id} index={i} />)}
        </div>
      </div>
    </section>
  );
}
