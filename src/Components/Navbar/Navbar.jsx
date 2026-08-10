import "./Navbar.css";
import { FaBars } from "react-icons/fa";

function Navbar({ setSidebarOpen }) {
  return (
    <div className="navbar">
      <button
        className="menu-btn"
        onClick={() => setSidebarOpen(true)}
      >
        <FaBars />
      </button>

      <h2>Welcome Back 👋</h2>
    </div>
  );
}

export default Navbar;