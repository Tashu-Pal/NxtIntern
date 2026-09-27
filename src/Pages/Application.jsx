import "./Application.css";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import StatCard from  "../Components/Cards/StatCard";
import {
  FaBriefcase,
  FaPaperPlane,
  FaUserCheck,
  FaCheckCircle,
  FaTimesCircle,
} from "react-icons/fa";
import { FaEdit, FaTrash } from "react-icons/fa";

const initialApplications = [
  {
    id: 1,
    company: "Google",
    role: "Frontend Intern",
    status: "Applied",
    date: "5 Aug",
  },
  {
    id: 2,
    company: "Microsoft",
    role: "Software Engineer Intern",
    status: "Interview",
    date: "3 Aug",
  },
  {
    id: 3,
    company: "Amazon",
    role: "SDE Intern",
    status: "Rejected",
    date: "1 Aug",
  },
];

function Application() {
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem("nxtintern-applications");
    return saved ? JSON.parse(saved) : initialApplications;
  });

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [formData, setFormData] = useState({
    company: "",
    role: "",
    status: "Applied",
    date: "",
  });

  useEffect(() => {
    localStorage.setItem(
      "nxtintern-applications",
      JSON.stringify(applications)
    );
  }, [applications]);

  const openAddModal = () => {
    setEditingId(null);

    setFormData({
      company: "",
      role: "",
      status: "Applied",
      date: "",
    });

    setShowModal(true);
  };

  const openEditModal = (application) => {
    setEditingId(application.id);

    setFormData({
      company: application.company,
      role: application.role,
      status: application.status,
      date: application.date,
    });

    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingId(null);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
  toast.warning("Please fill all fields!");
  return;
}

    if (editingId) {
      setApplications(
        applications.map((application) =>
          application.id === editingId
            ? {
                ...application,
                ...formData,
              }
            : application
        )
      );
     toast.info("Application updated!");  
    } else {
      const newApplication = {
        id: Date.now(),
        ...formData,
      };

      setApplications([newApplication, ...applications]);
       toast.success("Application added successfully!");
    }

    closeModal();
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this application?"
    );

    if (!confirmed) return;

    setApplications(
      applications.filter((application) => application.id !== id)
    );
    toast.error("Application deleted!");
  };

  const filteredApplications = applications.filter((application) => {
    const matchesSearch =
      application.company.toLowerCase().includes(search.toLowerCase()) ||
      application.role.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || application.status === filterStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="application-page">
     <div className="applications-banner">

  <div>
    <h1>Application Tracker 💼</h1>

    <p>
      Organize every internship application from Applied to Offer.
    </p>
  </div>

  <button
    className="banner-add-btn"
    onClick={openAddModal}
  >
    + Add Application
  </button>

</div> 
      
      <div className="application-stats">

 
  <StatCard
    icon={<FaBriefcase />}
    title="Total Applications"
    value={applications.length}
    subtitle="Applications tracked"
  />

  <StatCard
    icon={<FaPaperPlane />}
    title="Applied"
    value={applications.filter(app => app.status==="Applied").length}
    subtitle="Waiting for response"
  />

  <StatCard
    icon={<FaUserCheck />}
    title="Interviews"
    value={applications.filter(app => app.status==="Interview").length}
    subtitle="Interview rounds"
  />

  <StatCard
    icon={<FaCheckCircle />}
    title="Selected"
    value={applications.filter(app => app.status==="Selected").length}
    subtitle="Offers received"
  />

  <StatCard
    icon={<FaTimesCircle />}
    title="Rejected"
    value={applications.filter(app => app.status==="Rejected").length}
    subtitle="Keep applying 💪"
  />  

</div>
      <div className="application-controls">
        <input
          type="text"
          placeholder="Search company or role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        >
          <option value="All">All Statuses</option>
          <option value="Applied">Applied</option>
          <option value="Interview">Interview</option>
          <option value="Rejected">Rejected</option>
          <option value="Selected">Selected</option>
        </select>
      </div>

      <div className="application-table-wrapper">
        <table className="application-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Role</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredApplications.length > 0 ? (
              filteredApplications.map((application) => (
                <tr key={application.id}>
                  <td className="company-name">{application.company}</td>

                  <td>{application.role}</td>

                  <td>
                    <span
                      className={`status ${application.status.toLowerCase()}`}
                    >
                      {application.status}
                    </span>
                  </td>

                  <td>{application.date || "—"}</td>

                 <td className="action-buttons">
  <button
    className="edit-btn"
    onClick={() => openEditModal(application)}
  >
    <FaEdit />
  </button>

  <button
    className="delete-btn"
    onClick={() => handleDelete(application.id)}
  >
    <FaTrash />
  </button>


                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(application.id)}
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="empty-state">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={closeModal}>
          <div
            className="application-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <h2>
                {editingId ? "Edit Application" : "Add Application"}
              </h2>

              <button className="close-btn" onClick={closeModal}>
                ×
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <label>Company</label>

              <input
                type="text"
                name="company"
                placeholder="e.g. Google"
                value={formData.company}
                onChange={handleChange}
                required
              />

              <label>Role</label>

              <input
                type="text"
                name="role"
                placeholder="e.g. Frontend Intern"
                value={formData.role}
                onChange={handleChange}
                required
              />

              <label>Status</label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="Applied">Applied</option>
                <option value="Interview">Interview</option>
                <option value="Rejected">Rejected</option>
                <option value="Selected">Selected</option>
              </select>

              <label>Date</label>

              <input
                type="text"
                name="date"
                placeholder="e.g. 7 Aug"
                value={formData.date}
                onChange={handleChange}
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={closeModal}
                >
                  Cancel
                </button>

                <button type="submit" className="save-btn">
                  {editingId ? "Save Changes" : "Add Application"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Application;