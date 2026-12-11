import { useState } from 'react';

function useForm(initialValues) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    // Убираем ошибку только у поля, которое сейчас редактируют
    setErrors((prev) => ({ ...prev, [name]: '', form: '' }));
  };

  return { values, errors, setErrors, handleChange };
}

export default useForm;