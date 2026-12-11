import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="status-box">
      <h2>404 — Страница не найдена</h2>
      <p style={{ margin: '12px 0 20px', color: '#475569' }}>Запрошенный адрес не существует в приложении FitLog.</p>
      <Link to="/" className="btn-primary">На главную страницу</Link>
    </div>
  );
}
