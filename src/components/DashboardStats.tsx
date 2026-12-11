interface DashboardStatsProps {
  totalCount: number;
  totalMinutes: number;
  totalCalories: number;
  favoritesCount: number;
}

export function DashboardStats({
  totalCount,
  totalMinutes,
  totalCalories,
  favoritesCount,
}: DashboardStatsProps) {
  return (
    <section className="stats-grid" aria-label="Сводная статистика">
      <div className="stat-card">
        <span className="stat-label">Всего тренировок</span>
        <strong className="stat-value">{totalCount}</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Общее время</span>
        <strong className="stat-value">{totalMinutes} мин</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Сожжено калорий</span>
        <strong className="stat-value">{totalCalories} ккал</strong>
      </div>
      <div className="stat-card">
        <span className="stat-label">Избранных программ</span>
        <strong className="stat-value">{favoritesCount}</strong>
      </div>
    </section>
  );
}
