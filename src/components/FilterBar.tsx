import React, { memo } from 'react';
import type { FilterState } from '../types';

interface Props {
  filter: FilterState;
  categories: string[];
  onUpdate: (patch: Partial<FilterState>) => void;
  onReset: () => void;
}

const FilterBar: React.FC<Props> = memo(({ filter, categories, onUpdate, onReset }) => {
  const hasActive =
    filter.search || filter.priority !== 'all' || filter.status !== 'all' || filter.category;

  return (
    <div className="filter-bar">
      <div className="filter-search">
        <span className="filter-search-icon">🔍</span>
        <input
          type="search"
          placeholder="Поиск задач..."
          value={filter.search}
          onChange={(e) => onUpdate({ search: e.target.value })}
        />
      </div>

      <select value={filter.priority} onChange={(e) => onUpdate({ priority: e.target.value as FilterState['priority'] })}>
        <option value="all">Все приоритеты</option>
        <option value="high">Высокий</option>
        <option value="medium">Средний</option>
        <option value="low">Низкий</option>
      </select>

      <select value={filter.status} onChange={(e) => onUpdate({ status: e.target.value as FilterState['status'] })}>
        <option value="all">Все статусы</option>
        <option value="todo">К выполнению</option>
        <option value="in-progress">В процессе</option>
        <option value="done">Готово</option>
      </select>

      {categories.length > 0 && (
        <select value={filter.category} onChange={(e) => onUpdate({ category: e.target.value })}>
          <option value="">Все категории</option>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      )}

      {hasActive && (
        <button className="btn btn-ghost" onClick={onReset}>
          Сбросить
        </button>
      )}
    </div>
  );
});

FilterBar.displayName = 'FilterBar';
export default FilterBar;
