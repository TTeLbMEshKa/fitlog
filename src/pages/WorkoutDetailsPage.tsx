import { Link, useNavigate, useParams } from 'react-router-dom';
import { useWorkouts } from '../context/WorkoutsContext';

export function WorkoutDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { workouts, isLoading, toggleFavorite, deleteWorkout } = useWorkouts();

  if (isLoading) return <div className="status-box">Загрузка тренировки...</div>;

  const workout = workouts.find((item) => item.id === Number(id));

  if (!workout) {
    return (
      <div className="status-box error">
        <p>Тренировка с ID «{id}» не найдена.</p>
        <br />
        <Link to="/workouts" className="btn-primary">Вернуться в каталог</Link>
      </div>
    );
  }

  function handleDelete() {
    deleteWorkout(workout!.id);
    navigate('/workouts');
  }

  return (
    <article className="detail-card">
      <div className="detail-top">
        <button className="btn-secondary" onClick={() => navigate(-1)}>← Назад</button>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className={workout.isFavorite ? 'fav-btn active' : 'fav-btn'}
            onClick={() => toggleFavorite(workout.id)}
          >
            {workout.isFavorite ? '★ В избранном' : '☆ В избранное'}
          </button>
          <Link to={`/workouts/${workout.id}/edit`} className="btn-primary">Редактировать</Link>
          <button type="button" className="btn-danger" onClick={handleDelete}>Удалить</button>
        </div>
      </div>
      <h2>{workout.title}</h2>
      <p className="detail-meta">Дата: {workout.date} • Длительность: {workout.durationMinutes} мин • Расход: {workout.calories} ккал</p>
      <p className="detail-desc">{workout.description}</p>
    </article>
  );
}
