import "./Settings.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const defaultProfile = {
  name: "Your Name",
  email: "your@email.com",
  college: "Your College",
  branch: "CSE",
};

function Settings() {
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem("nxtintern-profile");
    return saved ? JSON.parse(saved) : defaultProfile;
  });

  const [theme, setTheme] = useState(
    localStorage.getItem("nxtintern-theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem(
      "nxtintern-profile",
      JSON.stringify(profile)
    );
  }, [profile]);

  useEffect(() => {
    localStorage.setItem("nxtintern-theme", theme);
  }, [theme]);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
  };

  const toggleTheme = () => {
    const newTheme =
      theme === "light" ? "dark" : "light";

    setTheme(newTheme);

    localStorage.setItem(
      "nxtintern-theme",
      newTheme
    );

    if (newTheme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  };

  const exportData = () => {
    const data = {
      applications: JSON.parse(
        localStorage.getItem("nxtintern-applications") || "[]"
      ),
      dsa: JSON.parse(
        localStorage.getItem("nxtintern-dsa") || "[]"
      ),
      goals: JSON.parse(
        localStorage.getItem("nxtintern-goals") || "[]"
      ),
      resume: JSON.parse(
        localStorage.getItem("nxtintern-resume") || "{}"
      ),
      profile,
    };

    const blob = new Blob(
      [JSON.stringify(data, null, 2)],
      {
        type: "application/json",
      }
    );

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");

    a.href = url;
    a.download = "nxtintern-data.json";
    a.click();
    toast.success("Data exported successfully!");

    URL.revokeObjectURL(url);
  };

  const resetData = () => {
    const confirmReset = window.confirm(
      "Delete all saved data?"
    );

    if (!confirmReset) return;

    localStorage.removeItem("nxtintern-applications");
    localStorage.removeItem("nxtintern-dsa");
    localStorage.removeItem("nxtintern-goals");
    localStorage.removeItem("nxtintern-resume");
    localStorage.removeItem("nxtintern-profile");

    toast.success("All data deleted successfully!");

    setTimeout(() => {
      window.location.reload();
    }, 1200);
  };

  return (
    <div className="settings-page">
      <div className="settings-header">
        <div>
          <h1>Settings</h1>
          <p>
            Manage your profile and application
            preferences.
          </p>
        </div>
      </div>

      <div className="settings-card">
        <h2>Profile</h2>

        <div className="settings-grid">
          <div>
            <label>Name</label>

            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Email</label>

            <input
              name="email"
              value={profile.email}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>College</label>

            <input
              name="college"
              value={profile.college}
              onChange={handleChange}
            />
          </div>

          <div>
            <label>Branch</label>

            <input
              name="branch"
              value={profile.branch}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
     
      <button
  className="save-profile-btn"
  onClick={() => toast.success("Profile saved successfully!")}
  
>
  Save Profile
</button>

      <div className="settings-card">
        <h2>Appearance</h2>

        <div className="theme-row">
          <span>Current Theme</span>

          <button
            className="theme-btn"
            onClick={toggleTheme}
          >
            {theme === "light"
              ? "🌞 Light"
              : "🌙 Dark"}
          </button>
        </div>
      </div>
            <div className="settings-card">
        <h2>Data Management</h2>

        <div className="settings-actions">
          <button
            className="action-btn export-btn"
            onClick={exportData}
          >
            📤 Export Data
          </button>

          <button
            className="action-btn reset-btn"
            onClick={resetData}
          >
            🗑 Reset All Data
          </button>
        </div>
      </div>

      <div className="settings-card">
        <h2>About NxtIntern</h2>

        <div className="about-box">
          <p>
            <strong>NxtIntern</strong> is your personal internship
            preparation dashboard.
          </p>

          <ul>
            <li>📌 Track internship applications</li>
            <li>🧠 Monitor DSA progress</li>
            <li>🎯 Manage personal goals</li>
            <li>📄 Maintain your resume</li>
            <li>📊 View analytics and productivity</li>
          </ul>

          <p className="version">
            Version 1.0 • Built with React ❤️
          </p>
        </div>
      </div>

    </div>
  );
}

export default Settings;