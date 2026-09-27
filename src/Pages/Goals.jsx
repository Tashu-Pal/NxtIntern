import "./Goals.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const initialGoals = [
  {
    id: 1,
    title: "Complete React",
    description: "Finish the React playlist and practice projects.",
    progress: 70,
  },
  {
    id: 2,
    title: "Solve DSA Problems",
    description: "Stay consistent with LeetCode and Striver's A2Z sheet.",
    progress: 45,
  },
  {
    id: 3,
    title: "Build Portfolio Projects",
    description: "Complete and deploy strong projects for internships.",
    progress: 60,
  },
];


function Goals() {
  const [goals, setGoals] = useState(() => {
    const saved = localStorage.getItem("nxtintern-goals");
    return saved ? JSON.parse(saved) : initialGoals;
  });

  const [showModal, setShowModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Medium",
  });

  useEffect(() => {
    localStorage.setItem("nxtintern-goals", JSON.stringify(goals));
  }, [goals]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const addGoal = (e) => {
    e.preventDefault();

   if (!formData.title.trim()) {
  toast.warning("Please enter a goal title!");
  return;
}
    const newGoal = {
      id: Date.now(),
      title: formData.title,
      description: formData.description,
      progress: 0,
      priority: formData.priority,
    };

    setGoals([newGoal, ...goals]);
    toast.success("Goal added successfully!");

    setFormData({
      title: "",
      description: "",
    });

    setShowModal(false);
  };

  const updateProgress = (id, value) => {
    setGoals(
      goals.map((goal) =>
        goal.id === id
          ? {
              ...goal,
              progress: Number(value),
            }
          : goal
      )
    );
   // toast.info("Goal updated!");
  };
  const deleteGoal = (id) => {
    setGoals(goals.filter((goal) => goal.id !== id));
    toast.error("Goal deleted!");
  };

  const completedGoals = goals.filter(
    (goal) => goal.progress === 100
  ).length;

  const overallProgress =
    goals.length === 0
      ? 0
      : Math.round(
          goals.reduce((sum, goal) => sum + goal.progress, 0) /
            goals.length
        );

  return (
    <div className="goals-page">
      <div className="goals-banner">

  <div>
    <h1>🎯 Goals Tracker</h1>

    <p>
      Build habits, stay consistent and achieve your career goals.
    </p>
  </div>

  <button
    className="goal-add-btn"
    onClick={() => setShowModal(true)}
  >
    + Add Goal
  </button>

</div>
        

      <div className="goal-summary">

  <div className="goal-summary-card">
    <h3>Total Goals</h3>
    <span>{goals.length}</span>
  </div>

  <div className="goal-summary-card">
    <h3>Completed</h3>
    <span>{completedGoals}</span>
  </div>

  <div className="goal-summary-card">
    <h3>In Progress</h3>
    <span>
      {goals.filter(
        goal => goal.progress > 0 && goal.progress < 100
      ).length}
    </span>
  </div>

  <div className="goal-summary-card">
    <h3>Overall Progress</h3>
    <span>{overallProgress}%</span>
  </div>


</div>

      <div className="goals-list">
        {goals.map((goal) => (
          <div className="goal-card" key={goal.id}>
            <div className="goal-card-top">
              <div>
               <h2>{goal.title}</h2>

<div className="goal-top-row">

  <span className={`priority ${(goal.priority || "Medium").toLowerCase()}`}>
    {goal.priority || "Medium"}
  </span>

  <span className="goal-badge">
    {goal.progress === 100
      ? "Completed ✅"
      : goal.progress >= 50
      ? "In Progress 🚀"
      : "Getting Started 🌱"}
  </span>

</div>

<p>{goal.description}</p>
              </div>

              <button
                className="goal-delete-btn"
                onClick={() => deleteGoal(goal.id)}
              >
                Delete
              </button>
            </div>

            <div className="goal-progress-info">
              <span>Progress</span>
              <strong>{goal.progress}%</strong>
            </div>

            <div className="goal-progress-track">
              <div
                className="goal-progress-fill"
                style={{ width: `${goal.progress}%` }}
              />
            </div>

            <input
              className="goal-slider"
              type="range"
              min="0"
              max="100"
              value={goal.progress}
              onChange={(e) =>
                updateProgress(goal.id, e.target.value)
              }
            />

            <div className="goal-progress-labels">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>

            {goal.progress === 100 && (
              <div className="goal-completed">🏆 Goal Completed</div>
            )}
          </div>
        ))}
      </div>

      {showModal && (
        <div
          className="goal-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="goal-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="goal-modal-header">
              <h2>Add New Goal</h2>
              

              <button
                className="goal-close-btn"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={addGoal}>
              <label>Goal Title</label>

              <input
                type="text"
                name="title"
                placeholder="e.g. Get a Frontend Internship"
                value={formData.title}
                onChange={handleChange}
                required
              />

              <label>Description</label>

              <textarea
                name="description"
                placeholder="What do you want to achieve?"
                value={formData.description}
                onChange={handleChange}
                rows="4"
              />
              <label>Priority</label>

<select
  name="priority"
  value={formData.priority}
  onChange={handleChange}
>
  <option value="High">🔴 High</option>
  <option value="Medium">🟡 Medium</option>
  <option value="Low">🟢 Low</option>
</select>

              <div className="goal-modal-actions">
                <button
                  type="button"
                  className="goal-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="goal-save-btn">
                  Add Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Goals;