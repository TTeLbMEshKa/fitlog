import { Link } from 'react-router-dom';
import { useWorkouts } from '../context/WorkoutsContext';
import { DashboardStats } from '../components/DashboardStats';
import { WorkoutList } from '../components/WorkoutList';

export function DashboardPage() {
  const { workouts, isLoading, error, favoritesCount, reloadFromApi } = useWorkouts();

  const totalMinutes = workouts.reduce((sum, item) => sum + item.durationMinutes, 0);
  const totalCalories = workouts.reduce((sum, item) => sum + item.calories, 0);

  return (
    <>
      <section className="page-top-bar">
        <div className="intro-block">
          <h2>Обзор активности</h2>
          <p>Данные загружаются по HTTP из внешнего REST API с поддержкой AbortController.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button type="button" className="btn-secondary" onClick={reloadFromApi} disabled={isLoading}>
            ↻ Обновить с API
          </button>
          <Link to="/workouts/new" className="btn-primary">+ Добавить тренировку</Link>
        </div>
      </section>
      {isLoading && <div className="status-box">Загрузка данных с внешнего API...</div>}
      {error && (
        <div className="status-box error">
          <p>{error}</p>
          <br />
          <button type="button" className="btn-primary" onClick={reloadFromApi}>Повторить запрос</button>
        </div>
      )}
      {!isLoading && !error && (
        <>
          <DashboardStats
            totalCount={workouts.length}
            totalMinutes={totalMinutes}
            totalCalories={totalCalories}
            favoritesCount={favoritesCount}
          />
          <section className="list-section">
            <h2>Тренировки из внешнего API</h2>
            <WorkoutList workouts={workouts} />
          </section>
        </>
      )}
    </>
  );
}
