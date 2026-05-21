import { renderHook, act } from '@testing-library/react';
import { useFilter } from '../hooks/useFilter';
import type { Task } from '../types';

const mockTasks: Task[] = [
  {
    id: '1', title: 'Fix bug', description: 'Critical bug', priority: 'high',
    status: 'todo', category: 'Work', dueDate: '', createdAt: '', updatedAt: '',
  },
  {
    id: '2', title: 'Write tests', description: '', priority: 'medium',
    status: 'in-progress', category: 'Work', dueDate: '', createdAt: '', updatedAt: '',
  },
  {
    id: '3', title: 'Buy groceries', description: '', priority: 'low',
    status: 'done', category: 'Personal', dueDate: '', createdAt: '', updatedAt: '',
  },
];

describe('useFilter', () => {
  it('returns all tasks by default', () => {
    const { result } = renderHook(() => useFilter(mockTasks));
    expect(result.current.filtered).toHaveLength(3);
  });

  it('filters by search text', () => {
    const { result } = renderHook(() => useFilter(mockTasks));
    act(() => result.current.updateFilter({ search: 'bug' }));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].id).toBe('1');
  });

  it('filters by priority', () => {
    const { result } = renderHook(() => useFilter(mockTasks));
    act(() => result.current.updateFilter({ priority: 'high' }));
    expect(result.current.filtered).toHaveLength(1);
  });

  it('filters by status', () => {
    const { result } = renderHook(() => useFilter(mockTasks));
    act(() => result.current.updateFilter({ status: 'done' }));
    expect(result.current.filtered).toHaveLength(1);
    expect(result.current.filtered[0].id).toBe('3');
  });

  it('filters by category', () => {
    const { result } = renderHook(() => useFilter(mockTasks));
    act(() => result.current.updateFilter({ category: 'Personal' }));
    expect(result.current.filtered).toHaveLength(1);
  });

  it('resets filter', () => {
    const { result } = renderHook(() => useFilter(mockTasks));
    act(() => result.current.updateFilter({ search: 'bug', priority: 'high' }));
    act(() => result.current.resetFilter());
    expect(result.current.filtered).toHaveLength(3);
  });
});
