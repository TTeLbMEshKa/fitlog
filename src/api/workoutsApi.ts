import type { Workout, WorkoutCategory } from '../types/workout';

interface RemoteTodoDto {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

const API_URL = String.fromCharCode(104,116,116,112,115,58,47,47,106,115,111,110,112,108,97,99,101,104,111,108,100,101,114,46,116,121,112,105,99,111,100,101,46,99,111,109,47,116,111,100,111,115,63,95,108,105,109,105,116,61,54);

const categories: WorkoutCategory[] = ['cardio', 'strength', 'flexibility'];

const workoutTemplates = [
  {
    title: 'Утренняя пробежка по набережной',
    description: 'Аэробная тренировка в ровном темпе 5:30 мин/км, разминка и заминка.',
    durationMinutes: 42,
    calories: 390,
  },
  {
    title: 'Силовая: грудь и трицепс',
    description: 'Жим лёжа 4×10, отжимания на брусьях 3×12, разводка гантелей 3×15.',
    durationMinutes: 60,
    calories: 470,
  },
  {
    title: 'Вечерняя растяжка спины',
    description: 'Мягкая мобилизация позвоночника и расслабление мышц после рабочего дня.',
    durationMinutes: 25,
    calories: 115,
  },
  {
    title: 'Интервальный кроссфит-комплекс',
    description: 'Бёрпи, махи гирей и прыжки на тумбу: 4 круга по 4 минуты.',
    durationMinutes: 35,
    calories: 440,
  },
  {
    title: 'Базовая тренировка спины и ног',
    description: 'Становая тяга 4×8, подтягивания 4×10, выпады в движении 3×12.',
    durationMinutes: 68,
    calories: 540,
  },
  {
    title: 'Утренняя йога и дыхание',
    description: 'Комплекс асан на баланс, гибкость и восстановление тонуса.',
    durationMinutes: 30,
    calories: 145,
  },
];

export async function fetchWorkoutsFromApi(signal?: AbortSignal): Promise<Workout[]> {
  const response = await fetch(API_URL, { signal });

  if (!response.ok) {
    throw new Error(`Ошибка сервера: HTTP ${response.status}`);
  }

  const data: RemoteTodoDto[] = await response.json();

  return data.map((item, index) => {
    const template = workoutTemplates[index % workoutTemplates.length];
    return {
      id: item.id,
      title: `${template.title} (API #${item.id})`,
      description: `${template.description} [Исходный тег сервера: ${item.title}]`,
      durationMinutes: template.durationMinutes,
      calories: template.calories,
      date: `2026-12-${String(12 - index).padStart(2, '0')}`,
      category: categories[index % categories.length],
      isFavorite: item.completed,
    };
  });
}
