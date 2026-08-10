import "./RecentActivityCard.css";

function RecentActivityCard({ company, role, status }) {

  const statusClass = status.toLowerCase();

  return (
    <div className="activity-card">

      <div>
        <h3>{company}</h3>
        <p>{role}</p>
      </div>

      <span className={`status ${statusClass}`}>
        {status}
      </span>

    </div>
  );
}

export default RecentActivityCard;