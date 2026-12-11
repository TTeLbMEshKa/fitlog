import { useEffect, useState } from 'react';
import type { Workout } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';
import { DashboardStats } from '../components/DashboardStats';

export function StatsPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchWorkoutsMock().then((data) => {
      if (!cancelled) { setWorkouts(data); setIsLoading(false); }
    });
    return () => { cancelled = true; };
  }, []);

  if (isLoading) return <div className="status-box">Загрузка статистики...</div>;

  const totalMinutes = workouts.reduce((s, w) => s + w.durationMinutes, 0);
  const totalCalories = workouts.reduce((s, w) => s + w.calories, 0);
  const favoritesCount = workouts.filter((w) => w.isFavorite).length;
  const cardioCount = workouts.filter((w) => w.category === 'cardio').length;
  const strengthCount = workouts.filter((w) => w.category === 'strength').length;
  const flexCount = workouts.filter((w) => w.category === 'flexibility').length;

  return (
    <>
      <section className="intro-block">
        <h2>Статистика и аналитика</h2>
        <p>Распределение тренировок по категориям и суммарные показатели активности.</p>
      </section>
      <DashboardStats totalCount={workouts.length} totalMinutes={totalMinutes} totalCalories={totalCalories} favoritesCount={favoritesCount} />
      <div className="detail-card">
        <h3>Распределение по типам нагрузки</h3>
        <ul className="stats-list">
          <li>Кардио тренировки: <strong>{cardioCount}</strong></li>
          <li>Силовые тренировки: <strong>{strengthCount}</strong></li>
          <li>Растяжка и йога: <strong>{flexCount}</strong></li>
        </ul>
      </div>
    </>
  );
}
