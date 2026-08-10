import "./StatCard.css";

function StatCard({ icon, title, value, subtitle }) {
  return (
    <div className="stat-card">
      <div className="card-icon">
        {icon}
      </div>

      <p className="card-title">{title}</p>

      <h2>{value}</h2>

      <small>{subtitle}</small>
    </div>
  );
}

export default StatCard;