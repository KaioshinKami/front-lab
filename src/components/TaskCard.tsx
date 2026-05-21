import React, { memo } from 'react';
import type { Task } from '../types';

interface Props {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: Task['status']) => void;
}

const priorityLabel: Record<Task['priority'], string> = {
  low: 'Низкий',
  medium: 'Средний',
  high: 'Высокий',
};

const statusLabel: Record<Task['status'], string> = {
  todo: 'К выполнению',
  'in-progress': 'В процессе',
  done: 'Готово',
};

const nextStatus: Record<Task['status'], Task['status']> = {
  todo: 'in-progress',
  'in-progress': 'done',
  done: 'todo',
};

const TaskCard: React.FC<Props> = memo(({ task, onEdit, onDelete, onStatusChange }) => {
  const isOverdue =
    task.dueDate && task.status !== 'done' && new Date(task.dueDate) < new Date();

  return (
    <div className={`task-card priority-${task.priority} ${task.status === 'done' ? 'task-done' : ''}`}>
      <div className="task-card-header">
        <span className={`badge badge-priority-${task.priority}`}>{priorityLabel[task.priority]}</span>
        {task.category && <span className="badge badge-category">{task.category}</span>}
        {isOverdue && <span className="badge badge-overdue">Просрочено</span>}
      </div>

      <h3 className="task-title">{task.title}</h3>
      {task.description && <p className="task-desc">{task.description}</p>}

      {task.dueDate && (
        <div className="task-due">
          <span className="task-due-icon">📅</span>
          {new Date(task.dueDate).toLocaleDateString('ru-RU')}
        </div>
      )}

      <div className="task-card-footer">
        <button
          className={`btn-status status-${task.status}`}
          onClick={() => onStatusChange(task.id, nextStatus[task.status])}
          title="Изменить статус"
        >
          {statusLabel[task.status]}
        </button>
        <div className="task-actions">
          <button className="btn-icon" onClick={() => onEdit(task)} title="Редактировать">
            ✏️
          </button>
          <button className="btn-icon btn-delete" onClick={() => onDelete(task.id)} title="Удалить">
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
});

TaskCard.displayName = 'TaskCard';
export default TaskCard;
