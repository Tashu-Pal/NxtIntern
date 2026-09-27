import "./StatCard.css";
import {
  FaBriefcase,
  FaPaperPlane,
  FaUserCheck,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";

function StatCard({ icon, title, value, subtitle }) {
  return (
    <div className="stat-card">
      <div className="card-icon">{icon}</div>
      <p className="card-title">{title}</p>
      <h2>{value}</h2>
      <small>{subtitle}</small>
    </div>
  );
}

export { FaBriefcase, FaPaperPlane, FaUserCheck, FaCheckCircle, FaTimesCircle };
export default StatCard;