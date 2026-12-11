import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import type { Workout } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';
import { DashboardStats } from '../components/DashboardStats';
import { WorkoutList } from '../components/WorkoutList';

export function DashboardPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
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

  const totalMinutes = workouts.reduce((sum, item) => sum + item.durationMinutes, 0);
  const totalCalories = workouts.reduce((sum, item) => sum + item.calories, 0);
  const favoritesCount = workouts.filter((item) => item.isFavorite).length;

  return (
    <>
      <section className="page-top-bar">
        <div className="intro-block">
          <h2>Обзор активности</h2>
          <p>Сводка ваших недавних тренировок, затраченного времени и расхода калорий.</p>
        </div>
        <Link to="/workouts/new" className="btn-primary">+ Добавить тренировку</Link>
      </section>
      {isLoading ? (
        <div className="status-box">Загрузка...</div>
      ) : (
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
