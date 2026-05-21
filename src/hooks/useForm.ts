import { useState, useCallback } from 'react';

type Validator<T> = Partial<Record<keyof T, (val: string) => string>>;

export function useForm<T extends Record<string, string>>(
  initialValues: T,
  validators?: Validator<T>
) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const { name, value } = e.target;
      setValues((prev) => ({ ...prev, [name]: value }));
      if (validators?.[name as keyof T]) {
        const err = validators[name as keyof T]!(value);
        setErrors((prev) => ({ ...prev, [name]: err }));
      }
    },
    [validators]
  );

  const handleBlur = useCallback((e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    if (validators?.[name as keyof T]) {
      const err = validators[name as keyof T]!(value);
      setErrors((prev) => ({ ...prev, [name]: err }));
    }
  }, [validators]);

  const validate = useCallback(() => {
    if (!validators) return true;
    const newErrors: Partial<Record<keyof T, string>> = {};
    let valid = true;
    for (const key in validators) {
      const err = validators[key]!(values[key] ?? '');
      if (err) {
        newErrors[key] = err;
        valid = false;
      }
    }
    setErrors(newErrors);
    setTouched(Object.keys(values).reduce((acc, k) => ({ ...acc, [k]: true }), {}));
    return valid;
  }, [validators, values]);

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const setFieldValues = useCallback((newValues: Partial<T>) => {
    setValues((prev) => ({ ...prev, ...newValues }));
  }, []);

  return { values, errors, touched, handleChange, handleBlur, validate, reset, setFieldValues };
}
