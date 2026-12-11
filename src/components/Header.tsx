import { NavLink } from 'react-router-dom';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export function Header({ title, subtitle }: HeaderProps) {
  return (
    <header className="header">
      <div className="container header-inner">
        <div>
          <span className="badge-mock">mock-данные</span>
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
            Избранное
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
