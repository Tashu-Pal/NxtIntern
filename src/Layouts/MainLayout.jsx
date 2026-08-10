import { Outlet } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "../Components/Navbar/Navbar";
import SideBar from "../Components/SideBar/SideBar";


function MainLayout() {
  const [theme, setTheme] = useState(
    localStorage.getItem("nxtintern-theme") || "light"
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const applyTheme = () => {
      const currentTheme =
        localStorage.getItem("nxtintern-theme") || "light";

      setTheme(currentTheme);

      if (currentTheme === "dark") {
        document.body.classList.add("dark");
      } else {
        document.body.classList.remove("dark");
      }
    };

    applyTheme();

    window.addEventListener("storage", applyTheme);

    return () =>
      window.removeEventListener("storage", applyTheme);
  }, []);

  useEffect(() => {
    if (theme === "dark") {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [theme]);

 return (
  <div className="layout">
    <SideBar
      sidebarOpen={sidebarOpen}
      setSidebarOpen={setSidebarOpen}
    />

    <div className="main-content">
      <Navbar setSidebarOpen={setSidebarOpen} />
      <Outlet />
    </div>
  </div>
);
}

export default MainLayout;
