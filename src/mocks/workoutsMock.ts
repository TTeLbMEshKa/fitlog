import type { Workout } from '../types/workout';

export const mockWorkouts: Workout[] = [
  {
    id: 1,
    title: 'Утренняя пробежка в парке',
    description: 'Лёгкий бег в ровном темпе на свежем воздухе, разминка суставов и заминка.',
    durationMinutes: 40,
    calories: 380,
    date: '2026-12-10',
    category: 'cardio',
    isFavorite: true,
  },
  {
    id: 2,
    title: 'Силовая: спина и плечи',
    description: 'Подтягивания 4×10, тяга гантелей в наклоне 4×12, жим стоя 3×10.',
    durationMinutes: 65,
    calories: 490,
    date: '2026-12-09',
    category: 'strength',
    isFavorite: true,
  },
  {
    id: 3,
    title: 'Вечерняя растяжка и мобильность',
    description: 'Комплекс упражнений на гибкость спины, тазобедренных суставов и снятие зажимов.',
    durationMinutes: 25,
    calories: 110,
    date: '2026-12-08',
    category: 'flexibility',
    isFavorite: false,
  },
  {
    id: 4,
    title: 'Интервальный велотренажёр',
    description: 'Чередование 1 минуты максимального ускорения и 2 минут спокойного кручения.',
    durationMinutes: 35,
    calories: 410,
    date: '2026-12-07',
    category: 'cardio',
    isFavorite: false,
  },
  {
    id: 5,
    title: 'Базовая тренировка ног',
    description: 'Приседания со штангой 4×8, выпады с гантелями 3×12, подъёмы на носки 4×15.',
    durationMinutes: 70,
    calories: 560,
    date: '2026-12-05',
    category: 'strength',
    isFavorite: true,
  },
  {
    id: 6,
    title: 'Утренняя йога для тонуса',
    description: 'Приветствие солнцу, баланс на одной ноге и дыхательные упражнения.',
    durationMinutes: 30,
    calories: 140,
    date: '2026-12-04',
    category: 'flexibility',
    isFavorite: false,
  },
];

export function fetchWorkoutsMock(): Promise<Workout[]> {
  return new Promise((resolve) => {
    window.setTimeout(() => {
      resolve(mockWorkouts.map((item) => ({ ...item })));
    }, 700);
  });
}
