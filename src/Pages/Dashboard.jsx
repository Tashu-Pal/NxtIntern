import {
  FaBriefcase,
  FaLaptopCode,
  FaFileAlt,
  FaChartLine,
} from "react-icons/fa";



import "./Dashboard.css";
import { useEffect, useState } from "react";
import StatCard from "../Components/Cards/StatCard";
import RecentActivityCard from "../Components/Cards/RecentActivityCard";
import GoalItem from "../Components/Goals/GoalItem";
import ProgressCard from "../Components/Progress/ProgressCard";

function Dashboard() {
  const [applications, setApplications] = useState([]);
const [problems, setProblems] = useState([]);
const [goalsData, setGoalsData] = useState([]);

useEffect(() => {
  setApplications(
    JSON.parse(localStorage.getItem("nxtintern-applications")) || []
  );

  setProblems(
    JSON.parse(localStorage.getItem("nxtintern-dsa")) || []
  );

  setGoalsData(
    JSON.parse(localStorage.getItem("nxtintern-goals")) || []
  );
}, []);

const solvedProblems = problems.filter(
  (problem) => problem.solved
).length;

const completedGoals = goalsData.filter(
  (goal) => goal.progress === 100
).length;

const resume =
  JSON.parse(localStorage.getItem("nxtintern-resume")) || {};

const resumeScore =
  resume.name &&
  resume.email &&
  resume.github
    ? "100%"
    : "80%";
const stats = [
  {
    icon: <FaBriefcase />,
    title: "Applications",
    value: applications.length,
    subtitle: "Total Applications",
  },

  {
    icon: <FaChartLine />,
    title: "Completed Goals",
    value: completedGoals,
    subtitle: `${goalsData.length} Total Goals`,
  },

  {
    icon: <FaLaptopCode />,
    title: "DSA Solved",
    value: solvedProblems,
    subtitle: `${problems.length} Total Problems`,
  },

  {
    icon: <FaFileAlt />,
    title: "Resume Score",
    value: resumeScore,
    subtitle: "Profile Complete",
  },
];

  const activities = applications.slice(0, 5);

const goals = goalsData.map((goal) => ({
  task: goal.title,
  completed: goal.progress === 100,
}));

return (
  <div>
    <h1>Dashboard</h1>

    <div className="stats-container">
      {stats.map((stat) => (
        <StatCard
          key={stat.title}
          icon={stat.icon}
          title={stat.title}
          value={stat.value}
          subtitle={stat.subtitle}
        />
      ))}
    </div>

    <ProgressCard
      title="Weekly Progress"
      percentage={
        goalsData.length === 0
          ? 0
          : Math.round(
              goalsData.reduce(
                (sum, goal) => sum + goal.progress,
                0
              ) / goalsData.length
            )
      }
    />

    <div className="dashboard-bottom">
      <div className="activity-section">
        <h2>Recent Activity</h2>

        {activities.length === 0 ? (
          <p>No applications yet.</p>
        ) : (
          activities.map((activity) => (
            <RecentActivityCard
              key={activity.company + activity.role}
              company={activity.company}
              role={activity.role}
              status={activity.status}
            />
          ))
        )}
      </div>

      <div className="goals-section">
        <h2>Today's Goals</h2>

        {goals.length === 0 ? (
          <p>No goals added yet.</p>
        ) : (
          goals.map((goal) => (
            <GoalItem
              key={goal.task}
              task={goal.task}
              completed={goal.completed}
            />
          ))
        )}
      </div>
    </div>
  </div>
);
}

export default Dashboard;