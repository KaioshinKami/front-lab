import { renderHook, act } from '@testing-library/react';
import { useForm } from '../hooks/useForm';

const initial = { title: '', category: '' };
const validators = {
  title: (v: string) => (v.trim().length < 2 ? 'Минимум 2 символа' : ''),
  category: (v: string) => (!v.trim() ? 'Обязательное поле' : ''),
};

describe('useForm', () => {
  it('initializes with default values', () => {
    const { result } = renderHook(() => useForm(initial, validators));
    expect(result.current.values).toEqual(initial);
    expect(result.current.errors).toEqual({});
  });

  it('updates value on change', () => {
    const { result } = renderHook(() => useForm(initial, validators));
    act(() => {
      result.current.handleChange({
        target: { name: 'title', value: 'Hello' },
      } as React.ChangeEvent<HTMLInputElement>);
    });
    expect(result.current.values.title).toBe('Hello');
  });

  it('validates and returns false when invalid', () => {
    const { result } = renderHook(() => useForm(initial, validators));
    let valid: boolean;
    act(() => { valid = result.current.validate(); });
    expect(valid!).toBe(false);
    expect(result.current.errors.title).toBeTruthy();
  });

  it('validates and returns true when valid', () => {
    const { result } = renderHook(() => useForm({ title: 'Hello', category: 'Work' }, validators));
    let valid: boolean;
    act(() => { valid = result.current.validate(); });
    expect(valid!).toBe(true);
  });

  it('resets to initial values', () => {
    const { result } = renderHook(() => useForm(initial, validators));
    act(() => {
      result.current.handleChange({
        target: { name: 'title', value: 'Test' },
      } as React.ChangeEvent<HTMLInputElement>);
    });
    act(() => result.current.reset());
    expect(result.current.values).toEqual(initial);
  });
});
