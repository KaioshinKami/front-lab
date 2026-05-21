import { useMemo, useState } from 'react';
import type { Task, FilterState } from '../types';

const initialFilter: FilterState = {
  search: '',
  priority: 'all',
  status: 'all',
  category: '',
};

export function useFilter(tasks: Task[]) {
  const [filter, setFilter] = useState<FilterState>(initialFilter);

  const filtered = useMemo(() => {
    return tasks.filter((task) => {
      const matchSearch =
        !filter.search ||
        task.title.toLowerCase().includes(filter.search.toLowerCase()) ||
        task.description.toLowerCase().includes(filter.search.toLowerCase());

      const matchPriority = filter.priority === 'all' || task.priority === filter.priority;
      const matchStatus = filter.status === 'all' || task.status === filter.status;
      const matchCategory = !filter.category || task.category === filter.category;

      return matchSearch && matchPriority && matchStatus && matchCategory;
    });
  }, [tasks, filter]);

  const updateFilter = (patch: Partial<FilterState>) => {
    setFilter((prev) => ({ ...prev, ...patch }));
  };

  const resetFilter = () => setFilter(initialFilter);

  return { filter, filtered, updateFilter, resetFilter };
}
