import { Route, Routes } from 'react-router-dom';
import { WorkoutsProvider } from './context/WorkoutsContext';
import { AppLayout } from './layouts/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { WorkoutsCatalogPage } from './pages/WorkoutsCatalogPage';
import { WorkoutDetailsPage } from './pages/WorkoutDetailsPage';
import { WorkoutFormPage } from './pages/WorkoutFormPage';
import { StatsPage } from './pages/StatsPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <WorkoutsProvider>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="workouts" element={<WorkoutsCatalogPage />} />
          <Route path="workouts/new" element={<WorkoutFormPage />} />
          <Route path="workouts/:id" element={<WorkoutDetailsPage />} />
          <Route path="workouts/:id/edit" element={<WorkoutFormPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="favorites" element={<FavoritesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </WorkoutsProvider>
  );
}

export default App;
