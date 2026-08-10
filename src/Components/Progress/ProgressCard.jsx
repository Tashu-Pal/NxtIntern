import "./ProgressCard.css";
import ProgressBar from "../ProgressBar/ProgressBar";

function ProgressCard({ title, percentage }) {
  return (
    <div className="progress-card">
      <h3>{title}</h3>

      <ProgressBar percentage={percentage} />

      <p>{percentage}% Completed</p>
    </div>
  );
}

export default ProgressCard;