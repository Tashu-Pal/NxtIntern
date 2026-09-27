import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaBriefcase,
  FaLaptopCode,
  FaFileAlt,
  FaBullseye,
  FaChartPie,
  FaCog,
} from "react-icons/fa";

import "./SideBar.css";

function SideBar({ sidebarOpen, setSidebarOpen }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
      ></div>

      {/* Sidebar */}
      <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <h1 className="logo">NxtIntern</h1>

        <ul>
          <li>
           <NavLink to="/dashboard" onClick={() => setSidebarOpen(false)}>
  <FaHome />
  <span>Dashboard</span>
</NavLink>
          </li>

          <li>
            <NavLink
              to="/dashboard/applications"
              onClick={() => setSidebarOpen(false)}
            >
              <FaBriefcase />
              <span>Applications</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/dsa" onClick={() => setSidebarOpen(false)}>
              <FaLaptopCode />
              <span>DSA Tracker</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/resume" onClick={() => setSidebarOpen(false)}>
              <FaFileAlt />
              <span>Resume</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/goals" onClick={() => setSidebarOpen(false)}>
              <FaBullseye />
              <span>Goals</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/analytics" onClick={() => setSidebarOpen(false)}>
              <FaChartPie />
              <span>Analytics</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dashboard/settings" onClick={() => setSidebarOpen(false)}>
              <FaCog />
              <span>Settings</span>
            </NavLink>
          </li>
        </ul>
      </div>

      
    </>
  );
}

export default SideBar;