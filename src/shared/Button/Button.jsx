import styles from './Button.module.css';

function Button({ children, type = 'button', fullWidth = false, ...rest }) {
  return (
    <button
      type={type}
      className={`${styles.button} ${fullWidth ? styles.fullWidth : ''}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default Button;