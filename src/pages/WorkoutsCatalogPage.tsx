import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { WorkoutCategory } from '../types/workout';
import { useWorkouts } from '../context/WorkoutsContext';
import { WorkoutList } from '../components/WorkoutList';

export function WorkoutsCatalogPage() {
  const { workouts, isLoading, error, reloadFromApi } = useWorkouts();
  const [filter, setFilter] = useState<'all' | WorkoutCategory>('all');

  const filtered = filter === 'all' ? workouts : workouts.filter((w) => w.category === filter);

  return (
    <>
      <section className="page-top-bar">
        <div className="intro-block">
          <h2>Каталог тренировок</h2>
          <p>Фильтрация тренировок, загруженных с удалённого сервера.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={reloadFromApi} disabled={isLoading}>
            ↻ Обновить с API
          </button>
          <Link to="/workouts/new" className="btn-primary">+ Добавить тренировку</Link>
        </div>
      </section>
      <div className="filter-bar">
        <button className={filter === 'all' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('all')}>Все ({workouts.length})</button>
        <button className={filter === 'cardio' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('cardio')}>Кардио</button>
        <button className={filter === 'strength' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('strength')}>Силовая</button>
        <button className={filter === 'flexibility' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('flexibility')}>Растяжка / Йога</button>
      </div>
      {isLoading && <div className="status-box">Загрузка данных с внешнего API...</div>}
      {error && (
        <div className="status-box error">
          <p>{error}</p>
          <br />
          <button type="button" className="btn-primary" onClick={reloadFromApi}>Повторить запрос</button>
        </div>
      )}
      {!isLoading && !error && <WorkoutList workouts={filtered} />}
    </>
  );
}
