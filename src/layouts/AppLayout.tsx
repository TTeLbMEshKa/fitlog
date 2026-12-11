import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';

export function AppLayout() {
  return (
    <div className="app-layout">
      <Header
        title="FitLog — Дневник тренировок"
        subtitle="Учёт занятий, контроль прогресса и избранные программы"
      />
      <main className="container main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">FitLog • Учебный проект на React + TypeScript</div>
      </footer>
    </div>
  );
}
