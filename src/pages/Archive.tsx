import React, { useMemo } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { useFilter } from '../hooks/useFilter';
import FilterBar from '../components/FilterBar';
import ConfirmDialog from '../components/ConfirmDialog';
import { useModal } from '../hooks/useModal';
import { useState, useCallback } from 'react';

const Archive: React.FC = () => {
  const { tasks, deleteTask, updateTask, categories } = useTaskContext();
  const doneTasks = useMemo(() => tasks.filter((t) => t.status === 'done'), [tasks]);
  const { filter, filtered, updateFilter, resetFilter } = useFilter(doneTasks);
  const confirmDialog = useModal();
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const openDelete = useCallback(
    (id: string) => {
      setDeleteId(id);
      confirmDialog.open();
    },
    [confirmDialog]
  );

  const confirmDelete = useCallback(() => {
    if (deleteId) deleteTask(deleteId);
    setDeleteId(null);
    confirmDialog.close();
  }, [deleteId, deleteTask, confirmDialog]);

  const handleRestore = useCallback(
    (id: string) => {
      updateTask(id, { status: 'todo' });
    },
    [updateTask]
  );

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Архив</h1>
          <p className="page-subtitle">{doneTasks.length} выполненных задач</p>
        </div>
      </div>

      <FilterBar
        filter={filter}
        categories={categories}
        onUpdate={updateFilter}
        onReset={resetFilter}
      />

      {doneTasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🏆</div>
          <h2>Архив пуст</h2>
          <p>Выполненные задачи будут отображаться здесь</p>
        </div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h2>Ничего не найдено</h2>
          <p>Попробуйте изменить фильтры</p>
        </div>
      ) : (
        <div className="archive-list">
          {filtered.map((task) => (
            <div key={task.id} className="archive-item">
              <div className="archive-item-info">
                <span className={`badge badge-priority-${task.priority}`}>
                  {task.priority === 'high' ? 'Высокий' : task.priority === 'medium' ? 'Средний' : 'Низкий'}
                </span>
                {task.category && <span className="badge badge-category">{task.category}</span>}
                <h3 className="archive-title">{task.title}</h3>
                {task.description && <p className="archive-desc">{task.description}</p>}
                <span className="archive-date">
                  Выполнено: {new Date(task.updatedAt).toLocaleDateString('ru-RU')}
                </span>
              </div>
              <div className="archive-actions">
                <button className="btn btn-ghost" onClick={() => handleRestore(task.id)}>
                  ↩ Восстановить
                </button>
                <button className="btn btn-danger-ghost" onClick={() => openDelete(task.id)}>
                  🗑️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        message="Удалить задачу из архива навсегда?"
        onConfirm={confirmDelete}
        onCancel={confirmDialog.close}
      />
    </div>
  );
};

export default Archive;
