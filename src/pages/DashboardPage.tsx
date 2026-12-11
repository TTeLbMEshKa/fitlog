import { useEffect, useState } from 'react';
import type { Workout } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';
import { Header } from '../components/Header';
import { DashboardStats } from '../components/DashboardStats';
import { WorkoutList } from '../components/WorkoutList';

export function DashboardPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isCancelled = false;

    fetchWorkoutsMock()
      .then((data) => {
        if (!isCancelled) {
          setWorkouts(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!isCancelled) {
          setError('Не удалось загрузить список тренировок');
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const totalMinutes = workouts.reduce((sum, item) => sum + item.durationMinutes, 0);
  const totalCalories = workouts.reduce((sum, item) => sum + item.calories, 0);
  const favoritesCount = workouts.filter((item) => item.isFavorite).length;

  return (
    <div className="app-layout">
      <Header
        title="FitLog — Дневник тренировок"
        subtitle="Учёт занятий, контроль прогресса и избранные программы"
      />
      <main className="container main-content">
        <section className="intro-block">
          <h2>Обзор активности</h2>
          <p>Сводка ваших недавних тренировок, затраченного времени и расхода калорий.</p>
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
      </main>
    </div>
  );
}
