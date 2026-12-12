import { useState } from 'react';
import {
  CONTACT_INFO,
  CONTACT_SUBJECTS,
  MESSAGE_MAX_LENGTH,
} from '../../constants/contact';
import { CONTACT_SUCCESS } from '../../constants/contactMessages';
import { useAuth } from '../../context/AuthContext';
import useForm from '../../hooks/useForm';
import { validateContactForm } from '../../utils/validators';
import { sendContactMessage } from '../../utils/sendContactMessage';
import FormField from '../../shared/FormField';
import SelectField from '../../shared/SelectField';
import Button from '../../shared/Button';
import styles from './ContactForm.module.css';

function ContactForm() {
  const { user } = useAuth();
  const { values, errors, setErrors, handleChange, reset } = useForm({
    name: user?.nickname ?? '',
    email: user?.email ?? '',
    subject: '',
    message: '',
  });
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleFieldChange = (event) => {
    setIsSent(false);
    handleChange(event);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setIsSent(false);
      return;
    }

    setIsSending(true);
    const result = await sendContactMessage(values);
    setIsSending(false);

    if (!result.ok) {
      setErrors({ form: 'Something went wrong. Please try again.' });
      return;
    }

    reset();
    setIsSent(true);
  };

  return (
    <section className={styles.section}>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <FormField
          label="Name"
          name="name"
          value={values.name}
          onChange={handleFieldChange}
          error={errors.name}
          autoComplete="nickname"
          placeholder="Your name"
          disabled={isSending}
        />

        <FormField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleFieldChange}
          error={errors.email}
          autoComplete="email"
          placeholder="you@example.com"
          disabled={isSending}
        />

        <SelectField
          label="Subject"
          name="subject"
          value={values.subject}
          onChange={handleFieldChange}
          options={CONTACT_SUBJECTS}
          error={errors.subject}
          placeholder="Choose a subject"
          disabled={isSending}
        />

        <FormField
          label="Message"
          name="message"
          value={values.message}
          onChange={handleFieldChange}
          error={errors.message}
          placeholder="How can we help?"
          hint={`${values.message.length} / ${MESSAGE_MAX_LENGTH}`}
          multiline
          disabled={isSending}
        />

        {errors.form && (
          <p className={styles.formError} role="alert">
            {errors.form}
          </p>
        )}

        {isSent && (
          <p className={styles.success} role="status">
            {CONTACT_SUCCESS.SENT}
          </p>
        )}

        <Button type="submit" fullWidth disabled={isSending}>
          {isSending ? 'Sending...' : 'Send message'}
        </Button>
      </form>

      <p className={styles.info}>
        Prefer email? Write to{' '}
        <a href={`mailto:${CONTACT_INFO.EMAIL}`}>{CONTACT_INFO.EMAIL}</a>.{' '}
        {CONTACT_INFO.REPLY_TIME}
      </p>
    </section>
  );
}

export default ContactForm;