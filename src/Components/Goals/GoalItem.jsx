import "./GoalItem.css";

function GoalItem({ task, completed }) {
  return (
    <div className="goal-item">
      <input
        type="checkbox"
        checked={completed}
        readOnly
      />

      <span>{task}</span>
    </div>
  );
}

export default GoalItem;