import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { WorkoutCategory } from '../types/workout';
import { useWorkouts } from '../context/WorkoutsContext';
import { WorkoutList } from '../components/WorkoutList';

export function WorkoutsCatalogPage() {
  const { workouts, isLoading } = useWorkouts();
  const [filter, setFilter] = useState<'all' | WorkoutCategory>('all');

  const filtered = filter === 'all' ? workouts : workouts.filter((w) => w.category === filter);

  return (
    <>
      <section className="page-top-bar">
        <div className="intro-block">
          <h2>Каталог тренировок</h2>
          <p>Фильтрация всех записей дневника по типу физической нагрузки.</p>
        </div>
        <Link to="/workouts/new" className="btn-primary">+ Добавить тренировку</Link>
      </section>
      <div className="filter-bar">
        <button className={filter === 'all' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('all')}>Все ({workouts.length})</button>
        <button className={filter === 'cardio' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('cardio')}>Кардио</button>
        <button className={filter === 'strength' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('strength')}>Силовая</button>
        <button className={filter === 'flexibility' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('flexibility')}>Растяжка / Йога</button>
      </div>
      {isLoading ? <div className="status-box">Загрузка...</div> : <WorkoutList workouts={filtered} />}
    </>
  );
}
