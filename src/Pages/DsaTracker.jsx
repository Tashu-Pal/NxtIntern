import "./DsaTracker.css";
import { useEffect, useMemo, useState } from "react";

const initialProblems = [
  {
    id: 1,
    name: "Two Sum",
    platform: "LeetCode",
    topic: "Arrays",
    difficulty: "Easy",
    solved: true,
  },
  {
    id: 2,
    name: "Best Time to Buy and Sell Stock",
    platform: "LeetCode",
    topic: "Arrays",
    difficulty: "Easy",
    solved: true,
  },
  {
    id: 3,
    name: "Longest Substring Without Repeating Characters",
    platform: "LeetCode",
    topic: "Sliding Window",
    difficulty: "Medium",
    solved: false,
  },
];

function DsaTracker() {
  const [problems, setProblems] = useState(() => {
    const saved = localStorage.getItem("nxtintern-dsa");

    return saved ? JSON.parse(saved) : initialProblems;
  });

  const [showModal, setShowModal] = useState(false);

  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [formData, setFormData] = useState({
    name: "",
    platform: "LeetCode",
    topic: "Arrays",
    difficulty: "Easy",
  });

  useEffect(() => {
    localStorage.setItem("nxtintern-dsa", JSON.stringify(problems));
  }, [problems]);

  const solvedCount = problems.filter((problem) => problem.solved).length;

  const progress =
    problems.length === 0
      ? 0
      : Math.round((solvedCount / problems.length) * 100);

  const topics = useMemo(() => {
    return [...new Set(problems.map((problem) => problem.topic))];
  }, [problems]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim()) return;

    const newProblem = {
      id: Date.now(),
      ...formData,
      solved: false,
    };

    setProblems([newProblem, ...problems]);

    setFormData({
      name: "",
      platform: "LeetCode",
      topic: "Arrays",
      difficulty: "Easy",
    });

    setShowModal(false);
  };

  const toggleSolved = (id) => {
    setProblems(
      problems.map((problem) =>
        problem.id === id
          ? {
              ...problem,
              solved: !problem.solved,
            }
          : problem
      )
    );
  };

  const deleteProblem = (id) => {
    setProblems(problems.filter((problem) => problem.id !== id));
  };

  const filteredProblems = problems.filter((problem) => {
    const matchesSearch =
      problem.name.toLowerCase().includes(search.toLowerCase()) ||
      problem.topic.toLowerCase().includes(search.toLowerCase());

    const matchesTopic =
      topicFilter === "All" || problem.topic === topicFilter;

    const matchesDifficulty =
      difficultyFilter === "All" ||
      problem.difficulty === difficultyFilter;

    const matchesStatus =
      statusFilter === "All" ||
      (statusFilter === "Solved" && problem.solved) ||
      (statusFilter === "Unsolved" && !problem.solved);

    return (
      matchesSearch &&
      matchesTopic &&
      matchesDifficulty &&
      matchesStatus
    );
  });

  return (
    <div className="dsa-page">
      <div className="dsa-header">
        <div>
          <h1>DSA Tracker</h1>
          <p>Track your problem-solving journey.</p>
        </div>

        <button
          className="dsa-add-btn"
          onClick={() => setShowModal(true)}
        >
          + Add Problem
        </button>
      </div>

      {/* STATS */}

      <div className="dsa-stats">
        <div className="dsa-stat-card">
          <span>Total Problems</span>
          <strong>{problems.length}</strong>
        </div>

        <div className="dsa-stat-card">
          <span>Solved</span>
          <strong>{solvedCount}</strong>
        </div>

        <div className="dsa-stat-card">
          <span>Remaining</span>
          <strong>{problems.length - solvedCount}</strong>
        </div>

        <div className="dsa-stat-card">
          <span>Progress</span>
          <strong>{progress}%</strong>
        </div>
      </div>

      {/* PROGRESS */}

      <div className="dsa-progress-card">
        <div className="progress-title">
          <span>Overall Progress</span>
          <strong>{progress}%</strong>
        </div>

        <div className="dsa-progress-track">
          <div
            className="dsa-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* CONTROLS */}

      <div className="dsa-controls">
        <input
          type="text"
          placeholder="Search problems..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
        >
          <option value="All">All Topics</option>

          {topics.map((topic) => (
            <option key={topic} value={topic}>
              {topic}
            </option>
          ))}
        </select>

        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
        >
          <option value="All">All Difficulty</option>
          <option value="Easy">Easy</option>
          <option value="Medium">Medium</option>
          <option value="Hard">Hard</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Solved">Solved</option>
          <option value="Unsolved">Unsolved</option>
        </select>
      </div>

      {/* PROBLEMS */}

      <div className="dsa-table-wrapper">
        <table className="dsa-table">
          <thead>
            <tr>
              <th>Problem</th>
              <th>Platform</th>
              <th>Topic</th>
              <th>Difficulty</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredProblems.length > 0 ? (
              filteredProblems.map((problem) => (
                <tr key={problem.id}>
                  <td className="problem-name">{problem.name}</td>

                  <td>{problem.platform}</td>

                  <td>{problem.topic}</td>

                  <td>
                    <span
                      className={`difficulty ${problem.difficulty.toLowerCase()}`}
                    >
                      {problem.difficulty}
                    </span>
                  </td>

                  <td>
                    <button
                      className={`solve-toggle ${
                        problem.solved ? "solved" : "unsolved"
                      }`}
                      onClick={() => toggleSolved(problem.id)}
                    >
                      {problem.solved ? "✓ Solved" : "Mark Solved"}
                    </button>
                  </td>

                  <td>
                    <button
                      className="dsa-delete-btn"
                      onClick={() => deleteProblem(problem.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="dsa-empty">
                  No problems found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* ADD MODAL */}

      {showModal && (
        <div
          className="dsa-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="dsa-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dsa-modal-header">
              <h2>Add DSA Problem</h2>

              <button
                className="dsa-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Problem Name</label>

              <input
                type="text"
                name="name"
                placeholder="e.g. Maximum Subarray"
                value={formData.name}
                onChange={handleChange}
                required
              />

              <label>Platform</label>

              <select
                name="platform"
                value={formData.platform}
                onChange={handleChange}
              >
                <option>LeetCode</option>
                <option>GeeksForGeeks</option>
                <option>CodeChef</option>
                <option>Codeforces</option>
                <option>HackerRank</option>
              </select>

              <label>Topic</label>

              <select
                name="topic"
                value={formData.topic}
                onChange={handleChange}
              >
                <option>Arrays</option>
                <option>Strings</option>
                <option>Linked List</option>
                <option>Stack</option>
                <option>Queue</option>
                <option>Binary Search</option>
                <option>Sliding Window</option>
                <option>Two Pointers</option>
                <option>Trees</option>
                <option>Graphs</option>
                <option>Dynamic Programming</option>
              </select>

              <label>Difficulty</label>

              <select
                name="difficulty"
                value={formData.difficulty}
                onChange={handleChange}
              >
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>

              <div className="dsa-modal-actions">
                <button
                  type="button"
                  className="dsa-cancel"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="dsa-save">
                  Add Problem
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default DsaTracker;