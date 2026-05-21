import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTaskContext } from '../context/TaskContext';

const Navbar: React.FC = () => {
  const { tasks } = useTaskContext();
  const todoCount = tasks.filter((t) => t.status === 'todo').length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="navbar-logo">✓</span>
        <span className="navbar-title">TaskFlow</span>
      </div>
      <div className="navbar-links">
        <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Дашборд
        </NavLink>
        <NavLink to="/tasks" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Задачи
          {(todoCount + inProgressCount) > 0 && (
            <span className="nav-badge">{todoCount + inProgressCount}</span>
          )}
        </NavLink>
        <NavLink to="/archive" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
          Архив
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
