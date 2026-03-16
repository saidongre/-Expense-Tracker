import './StatCard.css';

export default function StatCard({ title, amount, icon, color }) {
  return (
    <div className={`stat-card stat-card-${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3>{title}</h3>
        <p className="stat-amount">${amount.toFixed(2)}</p>
      </div>
    </div>
  );
}
