import React, { useEffect, useCallback } from 'react';
import type { Task, TaskFormData } from '../types';
import { useForm } from '../hooks/useForm';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: TaskFormData) => void;
  editTask?: Task | null;
}

type FormValues = Record<keyof TaskFormData, string>;

const defaultValues: FormValues = {
  title: '',
  description: '',
  priority: 'medium',
  status: 'todo',
  category: '',
  dueDate: '',
};

const validators: Partial<Record<keyof FormValues, (v: string) => string>> = {
  title: (v) => (v.trim().length < 2 ? 'Минимум 2 символа' : ''),
  category: (v) => (v.trim().length === 0 ? 'Укажите категорию' : ''),
};

const TaskModal: React.FC<Props> = ({ isOpen, onClose, onSubmit, editTask }) => {
  const { values, errors, touched, handleChange, handleBlur, validate, reset, setFieldValues } =
    useForm<FormValues>(defaultValues, validators);

  useEffect(() => {
    if (editTask) {
      setFieldValues({
        title: editTask.title,
        description: editTask.description,
        priority: editTask.priority,
        status: editTask.status,
        category: editTask.category,
        dueDate: editTask.dueDate,
      });
    } else {
      reset();
    }
  }, [editTask, isOpen]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!validate()) return;
      onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        priority: values.priority as TaskFormData['priority'],
        status: values.status as TaskFormData['status'],
        category: values.category.trim(),
        dueDate: values.dueDate,
      });
      reset();
      onClose();
    },
    [values, validate, onSubmit, onClose, reset]
  );

  const handleBackdrop = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (e.target === e.currentTarget) onClose();
    },
    [onClose]
  );

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={handleBackdrop}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div className="modal-header">
          <h2 id="modal-title">{editTask ? 'Редактировать задачу' : 'Новая задача'}</h2>
          <button className="modal-close" onClick={onClose} aria-label="Закрыть">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="title">Название *</label>
            <input
              id="title"
              name="title"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Введите название задачи"
              className={touched.title && errors.title ? 'input-error' : ''}
            />
            {touched.title && errors.title && <span className="error-msg">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Описание</label>
            <textarea
              id="description"
              name="description"
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Описание задачи (необязательно)"
              rows={3}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="priority">Приоритет</label>
              <select id="priority" name="priority" value={values.priority} onChange={handleChange}>
                <option value="low">Низкий</option>
                <option value="medium">Средний</option>
                <option value="high">Высокий</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Статус</label>
              <select id="status" name="status" value={values.status} onChange={handleChange}>
                <option value="todo">К выполнению</option>
                <option value="in-progress">В процессе</option>
                <option value="done">Готово</option>
              </select>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Категория *</label>
              <input
                id="category"
                name="category"
                value={values.category}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Работа, Личное..."
                className={touched.category && errors.category ? 'input-error' : ''}
              />
              {touched.category && errors.category && (
                <span className="error-msg">{errors.category}</span>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="dueDate">Срок выполнения</label>
              <input
                id="dueDate"
                name="dueDate"
                type="date"
                value={values.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Отмена
            </button>
            <button type="submit" className="btn btn-primary">
              {editTask ? 'Сохранить' : 'Создать'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;
