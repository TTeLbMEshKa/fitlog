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
          <span className="nav-item active">Главная</span>
          <span className="nav-item">Каталог</span>
          <span className="nav-item">Статистика</span>
          <span className="nav-item">Избранное</span>
        </nav>
      </div>
    </header>
  );
}
