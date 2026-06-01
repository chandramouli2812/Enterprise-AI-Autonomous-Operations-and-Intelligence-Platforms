import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Forecast from './pages/Forecast';
import Anomalies from './pages/Anomalies';
import Optimization from './pages/Optimization';
import Simulation from './pages/Simulation';
import Reports from './pages/Reports';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <div className="brand">Enterprise AI Operations</div>
          <nav className="topnav">
            <NavLink to="/" end className={({ isActive }) => `topnav__link${isActive ? ' active' : ''}`}>
              Dashboard
            </NavLink>
            <NavLink to="/forecast" className={({ isActive }) => `topnav__link${isActive ? ' active' : ''}`}>
              Forecast
            </NavLink>
            <NavLink to="/anomalies" className={({ isActive }) => `topnav__link${isActive ? ' active' : ''}`}>
              Anomalies
            </NavLink>
            <NavLink to="/optimization" className={({ isActive }) => `topnav__link${isActive ? ' active' : ''}`}>
              Optimization
            </NavLink>
            <NavLink to="/simulation" className={({ isActive }) => `topnav__link${isActive ? ' active' : ''}`}>
              Simulation
            </NavLink>
            <NavLink to="/reports" className={({ isActive }) => `topnav__link${isActive ? ' active' : ''}`}>
              Reports
            </NavLink>
          </nav>
        </header>

        <div className="content-wrapper">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/forecast" element={<Forecast />} />
            <Route path="/anomalies" element={<Anomalies />} />
            <Route path="/optimization" element={<Optimization />} />
            <Route path="/simulation" element={<Simulation />} />
            <Route path="/reports" element={<Reports />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
