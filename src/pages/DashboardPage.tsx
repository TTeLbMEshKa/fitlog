import { Link } from 'react-router-dom';
import { useWorkouts } from '../context/WorkoutsContext';
import { DashboardStats } from '../components/DashboardStats';
import { WorkoutList } from '../components/WorkoutList';

export function DashboardPage() {
  const { workouts, isLoading, error, favoritesCount } = useWorkouts();

  const totalMinutes = workouts.reduce((sum, item) => sum + item.durationMinutes, 0);
  const totalCalories = workouts.reduce((sum, item) => sum + item.calories, 0);

  return (
    <>
      <section className="page-top-bar">
        <div className="intro-block">
          <h2>Обзор активности</h2>
          <p>Сводка ваших недавних тренировок, затраченного времени и расхода калорий.</p>
        </div>
        <Link to="/workouts/new" className="btn-primary">+ Добавить тренировку</Link>
      </section>
      {isLoading && <div className="status-box">Загрузка...</div>}
      {error && <div className="status-box error">{error}</div>}
      {!isLoading && !error && (
        <>
          <DashboardStats
            totalCount={workouts.length}
            totalMinutes={totalMinutes}
            totalCalories={totalCalories}
            favoritesCount={favoritesCount}
          />
          <section className="list-section">
            <h2>Последние тренировки</h2>
            <WorkoutList workouts={workouts} />
          </section>
        </>
      )}
    </>
  );
}
