import { Link } from 'react-router-dom';
import { useLang } from '../context/LangContext.jsx';
import { contact } from '../data/contact.js';

export const policies = [
  { slug: 'privacy-policy', title: 'Privacy Policy' },
  { slug: 'terms-and-conditions', title: 'Terms & Conditions' },
  { slug: 'shipping-policy', title: 'Shipping Policy' },
  { slug: 'cancellation-refund-policy', title: 'Cancellation & Refund Policy' }
];

export default function Policy({ slug }) {
  const { t } = useLang();
  const translated = t(`policyPage.items.${slug}`);
  const title = typeof translated?.title === 'string' ? translated.title : (policies.find(item => item.slug === slug)?.title ?? '');
  const sections = Array.isArray(translated?.sections) ? translated.sections : [];

  return (
    <section className="section container policy-page">
      <p className="policy-eyebrow">{t('policyPage.eyebrow')}</p>
      <h1>{title}</h1>
      <div className="policy-layout">
        <nav className="policy-nav" aria-label={t('policyPage.navLabel')}>
          {policies.map(item => (
            <Link key={item.slug} to={'/' + item.slug} aria-current={item.slug === slug ? 'page' : undefined}>
              {t(`policyPage.items.${item.slug}.title`)}
            </Link>
          ))}
        </nav>
        <article className="policy-content">
          {sections.map(([heading, body]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}
          <section className="policy-contact">
            <h2>{t('policyPage.contactHeading')}</h2>
            <p>{t('policyPage.contactBody', { hours: contact.supportHours })}</p>
            {contact.address && <address className="business-address"><strong>{contact.businessName}</strong><br />{contact.address}</address>}
            <a href={'mailto:' + contact.email}>{contact.email}</a><br />
            <a href={'tel:' + contact.phone}>{contact.phoneLabel}</a>
            <p><Link to="/contact">{t('footer.contactUs')}</Link> · <Link to="/shop">{t('footer.shopDetails')}</Link></p>
          </section>
        </article>
      </div>
    </section>
  );
}
