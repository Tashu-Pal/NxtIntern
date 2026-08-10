import "./Resume.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";

const defaultResume = {
  name: "Your Name",
  headline: "Frontend Developer",
  email: "your@email.com",
  phone: "+91 XXXXX XXXXX",
  location: "Delhi, India",
  github: "github.com/yourusername",
  linkedin: "linkedin.com/in/yourusername",

  education: [
    {
      degree: "B.Tech in Computer Science",
      college: "Delhi Technical Campus",
      year: "2024 - 2028",
    },
  ],

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
  ],

  projects: [
    {
      name: "NxtIntern",
      description:
        "A personal internship and career tracking dashboard built with React.",
    },
  ],
};

function Resume() {
  const [resume, setResume] = useState(() => {
    const saved = localStorage.getItem("nxtintern-resume");

    return saved ? JSON.parse(saved) : defaultResume;
  });

  const [showEditor, setShowEditor] = useState(false);

  const [formData, setFormData] = useState(resume);

  useEffect(() => {
  localStorage.setItem(
    "nxtintern-resume",
    JSON.stringify(resume)
  );
}, [resume]);

  const openEditor = () => {
    setFormData(resume);
    setShowEditor(true);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = (e) => {
    e.preventDefault();

    setResume(formData);
    setShowEditor(false);
    toast.success("Resume saved successfully!");
  };

  return (
    <div className="resume-page">
      <div className="resume-header">
        <div>
          <h1>Resume</h1>
          <p>Create and manage your professional profile.</p>
        </div>

        <button className="resume-edit-btn" onClick={openEditor}>
          ✏️ Edit Resume
        </button>
      </div>

      <div className="resume-layout">
        {/* PREVIEW */}

        <div className="resume-preview">
          <div className="resume-paper">
            <div className="resume-profile">
              <h2>{resume.name}</h2>
              <h3>{resume.headline}</h3>

              <div className="resume-contact">
                <span>{resume.email}</span>
                <span>{resume.phone}</span>
                <span>{resume.location}</span>
              </div>

              <div className="resume-links">
                <span>{resume.github}</span>
                <span>{resume.linkedin}</span>
              </div>
            </div>

            <section className="resume-section">
              <h3>Education</h3>

              {resume.education.map((item, index) => (
                <div className="resume-item" key={index}>
                  <div>
                    <strong>{item.degree}</strong>
                    <p>{item.college}</p>
                  </div>

                  <span>{item.year}</span>
                </div>
              ))}
            </section>

            <section className="resume-section">
              <h3>Skills</h3>

              <div className="resume-skills">
                {resume.skills.map((skill, index) => (
                  <span key={index}>{skill}</span>
                ))}
              </div>
            </section>

            <section className="resume-section">
              <h3>Projects</h3>

              {resume.projects.map((project, index) => (
                <div className="resume-project" key={index}>
                  <strong>{project.name}</strong>
                  <p>{project.description}</p>
                </div>
              ))}
            </section>
          </div>
        </div>

        {/* SIDE INFO */}

        <div className="resume-side-card">
          <h2>Resume Checklist</h2>

          <div className="resume-check">
            <span>✓</span>
            <p>Professional headline</p>
          </div>

          <div className="resume-check">
            <span>✓</span>
            <p>Contact information</p>
          </div>

          <div className="resume-check">
            <span>✓</span>
            <p>Education details</p>
          </div>

          <div className="resume-check">
            <span>✓</span>
            <p>Technical skills</p>
          </div>

          <div className="resume-check">
            <span>✓</span>
            <p>Projects</p>
          </div>

          <button
            className="resume-side-edit"
            onClick={openEditor}
          >
            Update Resume
          </button>
        </div>
      </div>

      {/* EDIT MODAL */}

      {showEditor && (
        <div
          className="resume-modal-overlay"
          onClick={() => setShowEditor(false)}
        >
          <div
            className="resume-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="resume-modal-header">
              <h2>Edit Resume</h2>

              <button
                className="resume-close"
                onClick={() => setShowEditor(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSave}>
              <label>Name</label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
              />

              <label>Professional Headline</label>

              <input
                name="headline"
                value={formData.headline}
                onChange={handleChange}
              />

              <label>Email</label>

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
              />

              <label>Phone</label>

              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />

              <label>Location</label>

              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
              />

              <label>GitHub</label>

              <input
                name="github"
                value={formData.github}
                onChange={handleChange}
              />

              <label>LinkedIn</label>

              <input
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
              />

              <div className="resume-modal-actions">
                <button
                  type="button"
                  className="resume-cancel"
                  onClick={() => setShowEditor(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="resume-save">
                  Save Resume
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Resume;