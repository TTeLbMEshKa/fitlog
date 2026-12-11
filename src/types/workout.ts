export type WorkoutCategory = 'cardio' | 'strength' | 'flexibility';

export interface Workout {
  id: number;
  title: string;
  description: string;
  durationMinutes: number;
  calories: number;
  date: string;
  category: WorkoutCategory;
  isFavorite: boolean;
}
