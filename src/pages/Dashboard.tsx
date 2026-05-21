import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';
import StatsCard from '../components/StatsCard';
import TaskCard from '../components/TaskCard';
import { useModal } from '../hooks/useModal';
import TaskModal from '../components/TaskModal';
import type { Task, TaskFormData } from '../types';

const Dashboard: React.FC = () => {
  const { tasks, loading, addTask, updateTask, deleteTask } = useTaskContext();
  const navigate = useNavigate();
  const modal = useModal();

  const stats = useMemo(() => ({
    total: tasks.length,
    todo: tasks.filter((t) => t.status === 'todo').length,
    inProgress: tasks.filter((t) => t.status === 'in-progress').length,
    done: tasks.filter((t) => t.status === 'done').length,
    overdue: tasks.filter(
      (t) => t.dueDate && t.status !== 'done' && new Date(t.dueDate) < new Date()
    ).length,
  }), [tasks]);

  const recentTasks = useMemo(
    () =>
      [...tasks]
        .filter((t) => t.status !== 'done')
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        .slice(0, 4),
    [tasks]
  );

  const handleStatusChange = (id: string, status: Task['status']) => {
    updateTask(id, { status });
  };

  const handleDelete = (id: string) => {
    deleteTask(id);
  };

  const handleAdd = (data: TaskFormData) => {
    addTask(data);
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Дашборд</h1>
          <p className="page-subtitle">Обзор всех задач</p>
        </div>
        <button className="btn btn-primary" onClick={modal.open}>
          + Новая задача
        </button>
      </div>

      <div className="stats-grid">
        <StatsCard label="Всего задач" value={stats.total} icon="📋" color="blue" />
        <StatsCard label="К выполнению" value={stats.todo} icon="⏳" color="yellow" />
        <StatsCard label="В процессе" value={stats.inProgress} icon="🔄" color="purple" />
        <StatsCard label="Выполнено" value={stats.done} icon="✅" color="green" />
        {stats.overdue > 0 && (
          <StatsCard label="Просрочено" value={stats.overdue} icon="⚠️" color="red" />
        )}
      </div>

      {tasks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📝</div>
          <h2>Задач пока нет</h2>
          <p>Создайте первую задачу, чтобы начать работу</p>
          <button className="btn btn-primary" onClick={modal.open}>
            Создать задачу
          </button>
        </div>
      ) : (
        <>
          <div className="section-header">
            <h2 className="section-title">Активные задачи</h2>
            <button className="btn btn-ghost" onClick={() => navigate('/tasks')}>
              Все задачи →
            </button>
          </div>

          {recentTasks.length === 0 ? (
            <p className="text-muted">Все задачи выполнены 🎉</p>
          ) : (
            <div className="task-grid">
              {recentTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => navigate('/tasks')}
                  onDelete={handleDelete}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          )}
        </>
      )}

      <TaskModal isOpen={modal.isOpen} onClose={modal.close} onSubmit={handleAdd} />
    </div>
  );
};

export default Dashboard;
