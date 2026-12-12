import { useId, useState } from 'react';
import { EyeIcon, EyeOffIcon } from '../Icons';
import styles from './FormField.module.css';

function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  error,
  hint,
  autoComplete,
  placeholder,
  disabled = false,
  multiline = false,
  rows = 6,
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const [isVisible, setIsVisible] = useState(false);

  const isPassword = type === 'password';
  const inputType = isPassword && isVisible ? 'text' : type;
  const describedBy =
    [error && errorId, hint && hintId].filter(Boolean).join(' ') || undefined;

  const Control = multiline ? 'textarea' : 'input';
  const controlProps = multiline ? { rows } : { type: inputType };

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>

      <div className={styles.control}>
        <Control
          id={id}
          name={name}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={[
            styles.input,
            multiline ? styles.textarea : '',
            error ? styles.inputError : '',
            isPassword ? styles.inputWithToggle : '',
          ].join(' ')}
          {...controlProps}
        />

        {isPassword && (
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setIsVisible((prev) => !prev)}
            aria-label={isVisible ? 'Hide password' : 'Show password'}
            disabled={disabled}
          >
            {isVisible ? <EyeOffIcon /> : <EyeIcon />}
          </button>
        )}
      </div>

      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}

      {hint && (
        <div id={hintId} className={styles.hint}>
          {hint}
        </div>
      )}
    </div>
  );
}

export default FormField;