import { Link } from 'react-router';
import styles from './Button.module.css';

function Button({
  children,
  type = 'button',
  to,
  variant = 'primary',
  fullWidth = false,
  ...rest
}) {
  const className = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : '',
  ].join(' ');

  if (to) {
    return (
      <Link to={to} className={className} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={className} {...rest}>
      {children}
    </button>
  );
}

export default Button;