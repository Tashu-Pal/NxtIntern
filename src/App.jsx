import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./Layouts/MainLayout";

import Dashboard from "./Pages/Dashboard";
import Application from "./Pages/Application";
import DsaTracker from "./Pages/DsaTracker";
import Resume from "./Pages/Resume";
import Goals from "./Pages/Goals";
import Analytics from "./Pages/Analytics";
import Settings from "./Pages/Settings";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />

          <Route path="applications" element={<Application />} />
          <Route path="dsa" element={<DsaTracker />} />
          <Route path="resume" element={<Resume />} />
          <Route path="goals" element={<Goals />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;