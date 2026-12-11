import { useState, type FormEvent } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useWorkouts } from '../context/WorkoutsContext';
import type { WorkoutCategory } from '../types/workout';

export function WorkoutFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { workouts, addWorkout, updateWorkout } = useWorkouts();
  const existing = id ? workouts.find((w) => w.id === Number(id)) : undefined;

  const [title, setTitle] = useState(existing?.title ?? '');
  const [category, setCategory] = useState<WorkoutCategory>(existing?.category ?? 'cardio');
  const [durationMinutes, setDurationMinutes] = useState(existing?.durationMinutes ?? 30);
  const [calories, setCalories] = useState(existing?.calories ?? 250);
  const [date, setDate] = useState(existing?.date ?? '2026-12-12');
  const [description, setDescription] = useState(existing?.description ?? '');
  const [isFavorite, setIsFavorite] = useState(existing?.isFavorite ?? false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (existing) {
      updateWorkout({ id: existing.id, title, category, durationMinutes, calories, date, description, isFavorite });
    } else {
      addWorkout({ title, category, durationMinutes, calories, date, description, isFavorite });
    }
    navigate('/workouts');
  }

  return (
    <section className="detail-card">
      <h2>{existing ? `Редактирование: ${existing.title}` : 'Новая тренировка'}</h2>
      <form className="workout-form" onSubmit={handleSubmit}>
        <label>
          Название тренировки
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Например: Вечерний бег" />
        </label>
        <label>
          Категория нагрузки
          <select value={category} onChange={(e) => setCategory(e.target.value as WorkoutCategory)}>
            <option value="cardio">Кардио</option>
            <option value="strength">Силовая</option>
            <option value="flexibility">Растяжка / Йога</option>
          </select>
        </label>
        <div className="form-row">
          <label>
            Длительность (мин)
            <input type="number" min={1} value={durationMinutes} onChange={(e) => setDurationMinutes(Number(e.target.value))} />
          </label>
          <label>
            Калории (ккал)
            <input type="number" min={0} value={calories} onChange={(e) => setCalories(Number(e.target.value))} />
          </label>
          <label>
            Дата
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </label>
        </div>
        <label>
          Описание и заметки
          <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Упражнения, подходы, самочувствие..." />
        </label>
        <label style={{ flexDirection: 'row', alignItems: 'center', gap: '8px' }}>
          <input type="checkbox" checked={isFavorite} onChange={(e) => setIsFavorite(e.target.checked)} />
          Добавить в избранные программы
        </label>
        <div className="detail-top">
          <button type="button" className="btn-secondary" onClick={() => navigate(-1)}>Отмена</button>
          <button type="submit" className="btn-primary">Сохранить</button>
        </div>
      </form>
    </section>
  );
}
