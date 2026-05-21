import type { Task, TaskFormData } from '../types';

const STORAGE_KEY = 'task-tracker-tasks';

const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

const generateId = () => `task-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const getStored = (): Task[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const setStored = (tasks: Task[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
};

export const api = {
  async fetchTasks(): Promise<Task[]> {
    await delay(300);
    return getStored();
  },

  async createTask(data: TaskFormData): Promise<Task> {
    await delay(200);
    const now = new Date().toISOString();
    const task: Task = {
      id: generateId(),
      ...data,
      createdAt: now,
      updatedAt: now,
    };
    const tasks = getStored();
    setStored([...tasks, task]);
    return task;
  },

  async updateTask(id: string, data: Partial<TaskFormData>): Promise<Task> {
    await delay(200);
    const tasks = getStored();
    const idx = tasks.findIndex((t) => t.id === id);
    if (idx === -1) throw new Error('Task not found');
    const updated: Task = { ...tasks[idx], ...data, updatedAt: new Date().toISOString() };
    tasks[idx] = updated;
    setStored(tasks);
    return updated;
  },

  async deleteTask(id: string): Promise<void> {
    await delay(150);
    const tasks = getStored().filter((t) => t.id !== id);
    setStored(tasks);
  },
};
