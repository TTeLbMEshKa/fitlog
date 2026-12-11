import { NavLink } from 'react-router-dom';
import { useWorkouts } from '../context/WorkoutsContext';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  const { favoritesCount } = useWorkouts();

  return (
    <header className="header">
      <div className="container header-inner">
        <div>
          <span className="badge-mock">REST API • fetch</span>
          <h1 className="logo">{title}</h1>
          <p className="subtitle">{subtitle}</p>
        </div>
        <nav className="nav-stub" aria-label="Разделы приложения">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Главная
          </NavLink>
          <NavLink to="/workouts" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Каталог
          </NavLink>
          <NavLink to="/stats" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Статистика
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
            Избранное ({favoritesCount})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
