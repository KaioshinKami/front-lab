import React, { useState, useCallback } from 'react';
import { useTaskContext } from '../context/TaskContext';
import { useFilter } from '../hooks/useFilter';
import { useModal } from '../hooks/useModal';
import TaskCard from '../components/TaskCard';
import TaskModal from '../components/TaskModal';
import FilterBar from '../components/FilterBar';
import ConfirmDialog from '../components/ConfirmDialog';
import type { Task, TaskFormData } from '../types';

const Tasks: React.FC = () => {
  const { tasks, loading, addTask, updateTask, deleteTask, categories } = useTaskContext();
  const { filter, filtered, updateFilter, resetFilter } = useFilter(tasks);
  const modal = useModal();
  const confirmDialog = useModal();

  const [editTask, setEditTask] = useState<Task | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleAdd = useCallback(
    (data: TaskFormData) => {
      addTask(data);
    },
    [addTask]
  );

  const handleEdit = useCallback(
    (data: TaskFormData) => {
      if (editTask) updateTask(editTask.id, data);
      setEditTask(null);
    },
    [editTask, updateTask]
  );

  const openEdit = useCallback(
    (task: Task) => {
      setEditTask(task);
      modal.open();
    },
    [modal]
  );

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

  const handleStatusChange = useCallback(
    (id: string, status: Task['status']) => {
      updateTask(id, { status });
    },
    [updateTask]
  );

  const handleModalClose = useCallback(() => {
    setEditTask(null);
    modal.close();
  }, [modal]);

  const todoTasks = filtered.filter((t) => t.status === 'todo');
  const inProgressTasks = filtered.filter((t) => t.status === 'in-progress');
  const doneTasks = filtered.filter((t) => t.status === 'done');

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Задачи</h1>
          <p className="page-subtitle">{filtered.length} из {tasks.length} задач</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditTask(null); modal.open(); }}>
          + Новая задача
        </button>
      </div>

      <FilterBar
        filter={filter}
        categories={categories}
        onUpdate={updateFilter}
        onReset={resetFilter}
      />

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <h2>Задачи не найдены</h2>
          <p>Попробуйте изменить фильтры или создайте новую задачу</p>
        </div>
      ) : (
        <div className="kanban">
          <KanbanColumn
            title="К выполнению"
            tasks={todoTasks}
            color="yellow"
            onEdit={openEdit}
            onDelete={openDelete}
            onStatusChange={handleStatusChange}
          />
          <KanbanColumn
            title="В процессе"
            tasks={inProgressTasks}
            color="purple"
            onEdit={openEdit}
            onDelete={openDelete}
            onStatusChange={handleStatusChange}
          />
          <KanbanColumn
            title="Готово"
            tasks={doneTasks}
            color="green"
            onEdit={openEdit}
            onDelete={openDelete}
            onStatusChange={handleStatusChange}
          />
        </div>
      )}

      <TaskModal
        isOpen={modal.isOpen}
        onClose={handleModalClose}
        onSubmit={editTask ? handleEdit : handleAdd}
        editTask={editTask}
      />

      <ConfirmDialog
        isOpen={confirmDialog.isOpen}
        message="Вы уверены, что хотите удалить эту задачу?"
        onConfirm={confirmDelete}
        onCancel={confirmDialog.close}
      />
    </div>
  );
};

interface ColumnProps {
  title: string;
  tasks: Task[];
  color: string;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

const KanbanColumn: React.FC<ColumnProps> = React.memo(
  ({ title, tasks, color, onEdit, onDelete, onStatusChange }) => (
    <div className={`kanban-column kanban-${color}`}>
      <div className="kanban-header">
        <span className="kanban-title">{title}</span>
        <span className="kanban-count">{tasks.length}</span>
      </div>
      <div className="kanban-tasks">
        {tasks.length === 0 ? (
          <div className="kanban-empty">Нет задач</div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onEdit={onEdit}
              onDelete={onDelete}
              onStatusChange={onStatusChange}
            />
          ))
        )}
      </div>
    </div>
  )
);

KanbanColumn.displayName = 'KanbanColumn';

export default Tasks;
