import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Workout } from '../types/workout';
import { fetchWorkoutsMock } from '../mocks/workoutsMock';

interface WorkoutsContextValue {
  workouts: Workout[];
  isLoading: boolean;
  error: string | null;
  favoritesCount: number;
  toggleFavorite: (id: number) => void;
  addWorkout: (workout: Omit<Workout, 'id'>) => void;
  updateWorkout: (workout: Workout) => void;
  deleteWorkout: (id: number) => void;
}

const WorkoutsContext = createContext<WorkoutsContextValue | undefined>(undefined);

export function WorkoutsProvider({ children }: { children: ReactNode }) {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchWorkoutsMock()
      .then((data) => {
        if (!cancelled) {
          setWorkouts(data);
          setIsLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError('Не удалось загрузить тренировки');
          setIsLoading(false);
        }
      });
    return () => { cancelled = true; };
  }, []);

  const toggleFavorite = (id: number) => {
    setWorkouts((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item))
    );
  };

  const addWorkout = (newWorkout: Omit<Workout, 'id'>) => {
    setWorkouts((prev) => {
      const nextId = prev.length > 0 ? Math.max(...prev.map((w) => w.id)) + 1 : 1;
      return [{ ...newWorkout, id: nextId }, ...prev];
    });
  };

  const updateWorkout = (updated: Workout) => {
    setWorkouts((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  const deleteWorkout = (id: number) => {
    setWorkouts((prev) => prev.filter((item) => item.id !== id));
  };

  const favoritesCount = workouts.filter((w) => w.isFavorite).length;

  return (
    <WorkoutsContext.Provider
      value={{
        workouts,
        isLoading,
        error,
        favoritesCount,
        toggleFavorite,
        addWorkout,
        updateWorkout,
        deleteWorkout,
      }}
    >
      {children}
    </WorkoutsContext.Provider>
  );
}

export function useWorkouts() {
  const context = useContext(WorkoutsContext);
  if (!context) {
    throw new Error('useWorkouts должен использоваться внутри WorkoutsProvider');
  }
  return context;
}
