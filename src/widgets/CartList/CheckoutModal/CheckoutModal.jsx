import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { PAYMENT_DELAY_MS } from '../../../constants/checkout';
import { ROUTES } from '../../../constants/routes';
import useForm from '../../../hooks/useForm';
import {
  formatCardNumber,
  formatCvc,
  formatExpiry,
  validateCheckoutForm,
} from '../../../utils/checkout';
import { CheckIcon } from '../../../shared/Icons';
import FormField from '../../../shared/FormField';
import styles from './CheckoutModal.module.css';

const formatCents = (cents) => `$${(cents / 100).toFixed(2)}`;

const FORMATTERS = {
  number: formatCardNumber,
  expiry: formatExpiry,
  cvc: formatCvc,
};

export default function CheckoutModal({ games, totalCents, onConfirm, onClose }) {
  const dialogRef = useRef(null);
  const { values, errors, setErrors, handleChange } = useForm({
    name: '',
    number: '',
    expiry: '',
    cvc: '',
  });
  const [status, setStatus] = useState('form');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  const isPaying = status === 'paying';
  const isDone = status === 'done';

  function handleFieldChange(event) {
    const { name, value } = event.target;
    const format = FORMATTERS[name];
    handleChange({ target: { name, value: format ? format(value) : value } });
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (isPaying) return;

    const validationErrors = validateCheckoutForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('paying');
    setTimeout(() => {
      onConfirm();
      setStatus('done');
    }, PAYMENT_DELAY_MS);
  }

  // Во время оплаты окно закрыть нельзя
  function handleCancel(event) {
    if (isPaying) event.preventDefault();
  }

  function handleBackdropClick(event) {
    if (event.target === dialogRef.current && !isPaying) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="checkout-title"
      onCancel={handleCancel}
      onClose={onClose}
      onClick={handleBackdropClick}
    >
      {isDone ? (
        <div className={styles.success}>
          <span className={styles.successIcon}><CheckIcon size={32} /></span>
          <h2 id="checkout-title">Purchase complete</h2>
          <p>
            {games.length === 1 ? 'The game was' : `${games.length} games were`} added
            to your library.
          </p>
          <div className={styles.actions}>
            <Link to={ROUTES.LIBRARY} className={styles.primary}>Go to library</Link>
            <button type="button" className={styles.secondary} onClick={onClose}>
              Continue shopping
            </button>
          </div>
        </div>
      ) : (
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <h2 id="checkout-title" className={styles.title}>Checkout</h2>

          <ul className={styles.games}>
            {games.map((game) => (
              <li key={game.id}>{game.title}</li>
            ))}
          </ul>
          <p className={styles.total}>
            <span>Total</span>
            <strong>{formatCents(totalCents)}</strong>
          </p>

          <p className={styles.note}>
            This is a demo. Card details are not stored or sent anywhere.
          </p>

          <FormField
            label="Name on card"
            name="name"
            value={values.name}
            onChange={handleFieldChange}
            error={errors.name}
            autoComplete="cc-name"
            placeholder="John Smith"
            disabled={isPaying}
          />
          <FormField
            label="Card number"
            name="number"
            value={values.number}
            onChange={handleFieldChange}
            error={errors.number}
            autoComplete="cc-number"
            placeholder="1234 5678 9012 3456"
            disabled={isPaying}
          />
          <div className={styles.pair}>
            <FormField
              label="Expiry date"
              name="expiry"
              value={values.expiry}
              onChange={handleFieldChange}
              error={errors.expiry}
              autoComplete="cc-exp"
              placeholder="MM/YY"
              disabled={isPaying}
            />
            <FormField
              label="CVC"
              name="cvc"
              value={values.cvc}
              onChange={handleFieldChange}
              error={errors.cvc}
              autoComplete="cc-csc"
              placeholder="123"
              disabled={isPaying}
            />
          </div>

          <div className={styles.actions}>
            <button type="submit" className={styles.primary} disabled={isPaying}>
              {isPaying ? 'Processing...' : 'Confirm purchase'}
            </button>
            <button
              type="button"
              className={styles.secondary}
              onClick={onClose}
              disabled={isPaying}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </dialog>
  );
}