import { useLang } from '../context/LangContext.jsx';
import { Link } from 'react-router-dom';

const steps = ['bag', 'address', 'payment'];

export default function CheckoutSteps({ current, checkoutState, disabled = false }) {
  const { t } = useLang();
  const active = steps.indexOf(current);
  return (
    <nav className="checkout-steps" aria-label={t('checkoutSteps.label')}>
      <ol>
        {steps.map((step, index) => (
          <li key={step} className={index === active ? 'is-current' : index < active ? 'is-complete' : ''}>
            {index < active && !disabled ? (
              <Link to={step === 'bag' ? '/cart' : '/checkout/address'} state={checkoutState}>
                {t(`checkoutSteps.${step}`)}
              </Link>
            ) : (
              <span aria-current={index === active ? 'step' : undefined}>{t(`checkoutSteps.${step}`)}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
