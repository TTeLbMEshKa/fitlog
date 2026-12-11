import { useWorkouts } from '../context/WorkoutsContext';
import { WorkoutList } from '../components/WorkoutList';

export function FavoritesPage() {
  const { workouts, isLoading } = useWorkouts();
  const favoriteWorkouts = workouts.filter((w) => w.isFavorite);

  return (
    <>
      <section className="intro-block">
        <h2>Избранные программы ({favoriteWorkouts.length})</h2>
        <p>Быстрый доступ к вашим любимым и регулярным тренировкам.</p>
      </section>
      {isLoading ? <div className="status-box">Загрузка избранного...</div> : <WorkoutList workouts={favoriteWorkouts} />}
    </>
  );
}
