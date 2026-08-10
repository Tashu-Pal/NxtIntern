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
            <NavLink to="/" onClick={() => setSidebarOpen(false)}>
              <FaHome />
              <span>Dashboard</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/applications" onClick={() => setSidebarOpen(false)}>
              <FaBriefcase />
              <span>Applications</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/dsa" onClick={() => setSidebarOpen(false)}>
              <FaLaptopCode />
              <span>DSA Tracker</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/resume" onClick={() => setSidebarOpen(false)}>
              <FaFileAlt />
              <span>Resume</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/goals" onClick={() => setSidebarOpen(false)}>
              <FaBullseye />
              <span>Goals</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/analytics" onClick={() => setSidebarOpen(false)}>
              <FaChartPie />
              <span>Analytics</span>
            </NavLink>
          </li>

          <li>
            <NavLink to="/settings" onClick={() => setSidebarOpen(false)}>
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