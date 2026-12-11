import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import type { Workout } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';

export function WorkoutDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetchWorkoutsMock().then((data) => {
      if (!cancelled) {
        const found = data.find((item) => item.id === Number(id)) ?? null;
        setWorkout(found);
        setIsLoading(false);
      }
    });
    return () => { cancelled = true; };
  }, [id]);

  if (isLoading) return <div className="status-box">Загрузка тренировки...</div>;

  if (!workout) {
    return (
      <div className="status-box error">
        <p>Тренировка с ID «{id}» не найдена.</p>
        <br />
        <Link to="/workouts" className="btn-primary">Вернуться в каталог</Link>
      </div>
    );
  }

  return (
    <article className="detail-card">
      <div className="detail-top">
        <button className="btn-secondary" onClick={() => navigate(-1)}>← Назад</button>
        <Link to={`/workouts/${workout.id}/edit`} className="btn-primary">Редактировать</Link>
      </div>
      <h2>{workout.title} {workout.isFavorite && '★'}</h2>
      <p className="detail-meta">Дата: {workout.date} • Длительность: {workout.durationMinutes} мин • Расход: {workout.calories} ккал</p>
      <p className="detail-desc">{workout.description}</p>
    </article>
  );
}
