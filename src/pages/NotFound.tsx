import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div className="page not-found">
      <div className="empty-state">
        <div className="empty-icon" style={{ fontSize: '80px' }}>404</div>
        <h2>Страница не найдена</h2>
        <p>Такой страницы не существует</p>
        <button className="btn btn-primary" onClick={() => navigate('/')}>
          На главную
        </button>
      </div>
    </div>
  );
};

export default NotFound;
