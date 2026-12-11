import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Workout, WorkoutCategory } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';
import { WorkoutList } from '../components/WorkoutList';

export function WorkoutsCatalogPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filter, setFilter] = useState<'all' | WorkoutCategory>('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchWorkoutsMock().then((data) => {
      if (!cancelled) {
        setWorkouts(data);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, []);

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
        <button className={filter === 'all' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('all')}>Все</button>
        <button className={filter === 'cardio' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('cardio')}>Кардио</button>
        <button className={filter === 'strength' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('strength')}>Силовая</button>
        <button className={filter === 'flexibility' ? 'filter-btn active' : 'filter-btn'} onClick={() => setFilter('flexibility')}>Растяжка / Йога</button>
      </div>
      {isLoading ? <div className="status-box">Загрузка...</div> : <WorkoutList workouts={filtered} />}
    </>
  );
}
