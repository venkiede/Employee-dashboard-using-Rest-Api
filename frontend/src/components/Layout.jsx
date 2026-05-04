import { NavLink, Outlet } from "react-router-dom";

function Layout({ onLogout }) {
  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <h2>
            <span className="brand-icon">👥</span>
            EmpManager
          </h2>
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/add-employee" className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            <span className="link-icon">➕</span>Add Employee
          </NavLink>
          <NavLink to="/view-employees" className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            <span className="link-icon">📋</span>View Employees
          </NavLink>
          <NavLink to="/mock-api" className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}>
            <span className="link-icon">🌐</span>Mock API
          </NavLink>
        </nav>
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={onLogout}>
            <span>🚪</span>Logout
          </button>
        </div>
      </aside>
      <main className="main-content">
        <div className="page-enter">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default Layout;
