import "./Analytics.css";
import { useEffect, useMemo, useState } from "react";

function Analytics() {
  const [applications, setApplications] = useState([]);
  const [problems, setProblems] = useState([]);
  const [goals, setGoals] = useState([]);

  useEffect(() => {
    const apps =
      JSON.parse(localStorage.getItem("nxtintern-applications")) || [];

    const dsa =
      JSON.parse(localStorage.getItem("nxtintern-dsa")) || [];

    const goalData =
      JSON.parse(localStorage.getItem("nxtintern-goals")) || [];

    setApplications(apps);
    setProblems(dsa);
    setGoals(goalData);
  }, []);


  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (item) => item.status === "Applied"
  ).length;

  const interviewCount = applications.filter(
    (item) => item.status === "Interview"
  ).length;

  const rejectedCount = applications.filter(
    (item) => item.status === "Rejected"
  ).length;

  const selectedCount = applications.filter(
    (item) =>
      item.status === "Selected" ||
      item.status === "Offer"
  ).length;

 

  const totalProblems = problems.length;

  const solvedProblems = problems.filter(
    (problem) => problem.solved
  ).length;

  const easySolved = problems.filter(
    (problem) =>
      problem.solved &&
      problem.difficulty === "Easy"
  ).length;

  const mediumSolved = problems.filter(
    (problem) =>
      problem.solved &&
      problem.difficulty === "Medium"
  ).length;

  const hardSolved = problems.filter(
    (problem) =>
      problem.solved &&
      problem.difficulty === "Hard"
  ).length;

 

  const totalGoals = goals.length;

  const completedGoals = goals.filter(
    (goal) => goal.progress === 100
  ).length;

  const overallGoalProgress =
    goals.length === 0
      ? 0
      : Math.round(
          goals.reduce(
            (sum, goal) => sum + goal.progress,
            0
          ) / goals.length
        );


  const productivity = useMemo(() => {
    const appScore = Math.min(
      (totalApplications / 20) * 30,
      30
    );

    const dsaScore = Math.min(
      (solvedProblems / 100) * 40,
      40
    );

    const goalScore =
      (overallGoalProgress / 100) * 30;

    return Math.round(
      appScore + dsaScore + goalScore
    );
  }, [
    totalApplications,
    solvedProblems,
    overallGoalProgress,
  ]);

  const getWidth = (value, total) => {
    if (total === 0) return "0%";

    return `${Math.round((value / total) * 100)}%`;
  };

  return (
    <div className="analytics-page">

      <div className="analytics-header">

        <div>
          <h1>Analytics</h1>
          <p>
            Track your internship preparation
            progress.
          </p>
        </div>

      </div>


      <div className="analytics-cards">

        <div className="analytics-card">
          <span>Total Applications</span>
          <h2>{totalApplications}</h2>
        </div>

        <div className="analytics-card">
          <span>DSA Solved</span>
          <h2>{solvedProblems}</h2>
        </div>

        <div className="analytics-card">
          <span>Completed Goals</span>
          <h2>{completedGoals}</h2>
        </div>

        <div className="analytics-card productivity">
          <span>Productivity</span>

          <h2>{productivity}%</h2>
        </div>

      </div>

    

      <div className="analytics-section">

        <h2>Application Status</h2>

        <div className="progress-item">

          <div className="progress-label">
            <span>Applied</span>
            <strong>{appliedCount}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill blue"
              style={{
                width: getWidth(
                  appliedCount,
                  totalApplications
                ),
              }}
            />
          </div>

        </div>

        <div className="progress-item">

          <div className="progress-label">
            <span>Interview</span>
            <strong>{interviewCount}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill green"
              style={{
                width: getWidth(
                  interviewCount,
                  totalApplications
                ),
              }}
            />
          </div>

        </div>

        <div className="progress-item">

          <div className="progress-label">
            <span>Rejected</span>
            <strong>{rejectedCount}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill red"
              style={{
                width: getWidth(
                  rejectedCount,
                  totalApplications
                ),
              }}
            />
          </div>

        </div>

        <div className="progress-item">

          <div className="progress-label">
            <span>Selected</span>
            <strong>{selectedCount}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill purple"
              style={{
                width: getWidth(
                  selectedCount,
                  totalApplications
                ),
              }}
            />
          </div>

        </div>

      </div>
            {/* DSA BREAKDOWN */}

      <div className="analytics-section">

        <h2>DSA Breakdown</h2>

        <div className="progress-item">

          <div className="progress-label">
            <span>Easy</span>
            <strong>{easySolved}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill green"
              style={{
                width: getWidth(easySolved, totalProblems),
              }}
            />
          </div>

        </div>

        <div className="progress-item">

          <div className="progress-label">
            <span>Medium</span>
            <strong>{mediumSolved}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill orange"
              style={{
                width: getWidth(mediumSolved, totalProblems),
              }}
            />
          </div>

        </div>

        <div className="progress-item">

          <div className="progress-label">
            <span>Hard</span>
            <strong>{hardSolved}</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill red"
              style={{
                width: getWidth(hardSolved, totalProblems),
              }}
            />
          </div>

        </div>

      </div>

      {/* GOALS */}

      <div className="analytics-section">

        <h2>Goal Progress</h2>

        <div className="goal-summary-card">

          <div className="goal-row">
            <span>Total Goals</span>
            <strong>{totalGoals}</strong>
          </div>

          <div className="goal-row">
            <span>Completed</span>
            <strong>{completedGoals}</strong>
          </div>

          <div className="goal-row">
            <span>Overall Progress</span>
            <strong>{overallGoalProgress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill blue"
              style={{
                width: `${overallGoalProgress}%`,
              }}
            />
          </div>

        </div>

      </div>

      {/* PRODUCTIVITY */}

      <div className="analytics-section productivity-box">

        <h2>Overall Productivity Score</h2>

        <div className="productivity-circle">

          <div className="circle">

            <h1>{productivity}%</h1>

            <span>Keep Going 🚀</span>

          </div>

        </div>

        <div className="productivity-details">

          <div className="goal-row">
            <span>Applications</span>
            <strong>{totalApplications}</strong>
          </div>

          <div className="goal-row">
            <span>Solved Problems</span>
            <strong>{solvedProblems}</strong>
          </div>

          <div className="goal-row">
            <span>Completed Goals</span>
            <strong>{completedGoals}</strong>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;