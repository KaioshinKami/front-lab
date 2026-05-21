import React, { createContext, useContext, useEffect, useReducer, useCallback } from 'react';
import type { Task, TaskFormData } from '../types';
import { api } from '../services/api';

// ── State ──────────────────────────────────────────────────────────────────
interface TaskState {
  tasks: Task[];
  loading: boolean;
  error: string | null;
}

type Action =
  | { type: 'SET_LOADING' }
  | { type: 'SET_ERROR'; payload: string }
  | { type: 'SET_TASKS'; payload: Task[] }
  | { type: 'ADD_TASK'; payload: Task }
  | { type: 'UPDATE_TASK'; payload: Task }
  | { type: 'DELETE_TASK'; payload: string };

function reducer(state: TaskState, action: Action): TaskState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: true, error: null };
    case 'SET_ERROR':
      return { ...state, loading: false, error: action.payload };
    case 'SET_TASKS':
      return { ...state, loading: false, tasks: action.payload };
    case 'ADD_TASK':
      return { ...state, loading: false, tasks: [...state.tasks, action.payload] };
    case 'UPDATE_TASK':
      return {
        ...state,
        loading: false,
        tasks: state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };
    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };
    default:
      return state;
  }
}

// ── Context ────────────────────────────────────────────────────────────────
interface TaskContextValue extends TaskState {
  addTask: (data: TaskFormData) => Promise<void>;
  updateTask: (id: string, data: Partial<TaskFormData>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  categories: string[];
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { tasks: [], loading: false, error: null });

  useEffect(() => {
    dispatch({ type: 'SET_LOADING' });
    api
      .fetchTasks()
      .then((tasks) => dispatch({ type: 'SET_TASKS', payload: tasks }))
      .catch(() => dispatch({ type: 'SET_ERROR', payload: 'Не удалось загрузить задачи' }));
  }, []);

  const addTask = useCallback(async (data: TaskFormData) => {
    dispatch({ type: 'SET_LOADING' });
    try {
      const task = await api.createTask(data);
      dispatch({ type: 'ADD_TASK', payload: task });
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Не удалось создать задачу' });
    }
  }, []);

  const updateTask = useCallback(async (id: string, data: Partial<TaskFormData>) => {
    try {
      const task = await api.updateTask(id, data);
      dispatch({ type: 'UPDATE_TASK', payload: task });
    } catch {
      dispatch({ type: 'SET_ERROR', payload: 'Не удалось обновить задачу' });
    }
  }, []);

  const deleteTask = useCallback(async (id: string) => {
    await api.deleteTask(id);
    dispatch({ type: 'DELETE_TASK', payload: id });
  }, []);

  const categories = React.useMemo(
    () => [...new Set(state.tasks.map((t) => t.category).filter(Boolean))],
    [state.tasks]
  );

  return (
    <TaskContext.Provider value={{ ...state, addTask, updateTask, deleteTask, categories }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTaskContext() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used within TaskProvider');
  return ctx;
}
