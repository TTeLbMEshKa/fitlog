import { Link } from 'react-router-dom';
import type { Workout, WorkoutCategory } from '../types/workout';

interface WorkoutListProps {
  workouts: Workout[];
}

const categoryLabels: Record<WorkoutCategory, string> = {
  cardio: 'Кардио',
  strength: 'Силовая',
  flexibility: 'Растяжка / Йога',
};

export function WorkoutList({ workouts }: WorkoutListProps) {
  if (workouts.length === 0) {
    return <p className="empty-text">Записей о тренировках пока нет.</p>;
  }

  return (
    <div className="workout-list">
      {workouts.map((workout) => (
        <article key={workout.id} className="workout-card">
          <div className="workout-card-top">
            <span className={`category-tag category-${workout.category}`}>
              {categoryLabels[workout.category]}
            </span>
            <span className="workout-date">{workout.date}</span>
          </div>
          <h3 className="workout-title">
            <Link to={`/workouts/${workout.id}`} className="card-link">
              {workout.title} {workout.isFavorite && <span title="В избранном">★</span>}
            </Link>
          </h3>
          <p className="workout-desc">{workout.description}</p>
          <div className="workout-meta">
            <span>⏱ {workout.durationMinutes} мин</span>
            <span>🔥 {workout.calories} ккал</span>
            <Link to={`/workouts/${workout.id}`} className="details-link">
              Подробнее →
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
