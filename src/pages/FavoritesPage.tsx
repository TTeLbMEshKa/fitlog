import { useEffect, useState } from 'react';
import type { Workout } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';
import { WorkoutList } from '../components/WorkoutList';

export function FavoritesPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchWorkoutsMock().then((data) => {
      if (!cancelled) { setWorkouts(data.filter((w) => w.isFavorite)); setIsLoading(false); }
    });
    return () => { cancelled = true; };
  }, []);

  return (
    <>
      <section className="intro-block">
        <h2>Избранные программы</h2>
        <p>Быстрый доступ к вашим любимым и регулярным тренировкам.</p>
      </section>
      {isLoading ? <div className="status-box">Загрузка избранного...</div> : <WorkoutList workouts={workouts} />}
    </>
  );
}
