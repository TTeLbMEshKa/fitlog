import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Workout } from '../types/workout';
import { fetchWorkoutsFromApi } from '../api/workoutsApi';

interface WorkoutsContextValue {
  workouts: Workout[];
  isLoading: boolean;
  error: string | null;
  favoritesCount: number;
  reloadFromApi: () => void;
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
  const [reloadTrigger, setReloadTrigger] = useState<number>(0);

  useEffect(() => {
    const controller = new AbortController();
    setIsLoading(true);
    setError(null);

    fetchWorkoutsFromApi(controller.signal)
      .then((data) => {
        setWorkouts(data);
        setIsLoading(false);
      })
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setError(err instanceof Error ? err.message : 'Ошибка загрузки данных с сервера');
        setIsLoading(false);
      });

    return () => {
      controller.abort();
    };
  }, [reloadTrigger]);

  const reloadFromApi = useCallback(() => {
    setReloadTrigger((prev) => prev + 1);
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
        reloadFromApi,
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
