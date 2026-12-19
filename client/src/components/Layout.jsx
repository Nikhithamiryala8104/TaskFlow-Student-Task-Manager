import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <NavLink className="brand" to="/dashboard">
          <span className="brand-mark">T</span>
          <span>TaskFlow</span>
        </NavLink>
        <nav className="nav-list" aria-label="Main navigation">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/tasks">My Tasks</NavLink>
          <NavLink to="/tasks/new">Add Task</NavLink>
          <NavLink to="/profile">Profile</NavLink>
        </nav>
        <button className="logout-button" type="button" onClick={handleLogout}>
          Logout
        </button>
      </aside>
      <main className="main-content">
        <header className="topbar">
          <div>
            <small>Welcome back</small>
            <strong>{user?.name}</strong>
          </div>
          <div className="avatar" aria-label={`${user?.name} profile`}>
            {user?.name?.charAt(0).toUpperCase()}
          </div>
        </header>
        <Outlet />
      </main>
    </div>
  );
}
