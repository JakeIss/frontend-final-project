import { useEffect, useState } from 'react';
import { REGISTER_SUCCESS_DELAY_MS } from '../../constants/auth';
import useForm from '../../hooks/useForm';
import AuthCard from '../../shared/AuthCard';
import FormField from '../../shared/FormField';
import Button from '../../shared/Button';
import styles from './AuthForm.module.css';

function renderHint(field) {
  if (!field.hintList) return undefined;
  return (
    <>
      {field.hintTitle && <p className={styles.hintTitle}>{field.hintTitle}</p>}
      <ul className={styles.hintList}>
        {field.hintList.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}

function AuthForm({
  title,
  subtitle,
  fields,
  validate,
  onSubmit,
  onSuccess,
  submitLabel,
  successMessage,
  footer,
}) {
  const { values, errors, setErrors, handleChange } = useForm(
    Object.fromEntries(fields.map((field) => [field.name, ''])),
  );
  const [isSuccess, setIsSuccess] = useState(false);

  // После успеха показываем сообщение, затем вызываем onSuccess
  useEffect(() => {
    if (!isSuccess) return undefined;
    const timerId = setTimeout(() => onSuccess?.(), REGISTER_SUCCESS_DELAY_MS);
    return () => clearTimeout(timerId);
  }, [isSuccess, onSuccess]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const result = onSubmit(values);
    if (!result.ok) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    if (successMessage) {
      setIsSuccess(true);
    } else {
      onSuccess?.();
    }
  };

  return (
    <AuthCard title={title} subtitle={subtitle} footer={footer}>
      {isSuccess && (
        <p className={styles.success} role="status">
          {successMessage}
        </p>
      )}

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        {fields.map((field) => (
          <FormField
            key={field.name}
            label={field.label}
            name={field.name}
            type={field.type}
            value={values[field.name]}
            onChange={handleChange}
            error={errors[field.name]}
            hint={renderHint(field)}
            autoComplete={field.autoComplete}
            placeholder={field.placeholder}
            disabled={isSuccess}
          />
        ))}

        {errors.form && (
          <p className={styles.formError} role="alert">
            {errors.form}
          </p>
        )}

        <Button type="submit" fullWidth disabled={isSuccess}>
          {submitLabel}
        </Button>
      </form>
    </AuthCard>
  );
}

export default AuthForm;