import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Activity, LogOut, PlusCircle, LayoutDashboard } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  function handleLogout() { logout(); navigate("/login"); }
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <Link to="/" className="brand"><span className="brand-icon"><Activity size={21}/></span><span>MediTrack</span></Link>
        <div className="side-label">MENU</div>
        <NavLink to="/" end className={({isActive}) => `side-link ${isActive ? "active" : ""}`}><LayoutDashboard size={18}/> Dashboard</NavLink>
        <NavLink to="/medicines/new" className={({isActive}) => `side-link ${isActive ? "active" : ""}`}><PlusCircle size={18}/> Add medicine</NavLink>
        <div className="sidebar-bottom">
          <div className="user-chip"><div className="avatar">{user?.name?.[0]?.toUpperCase() || "U"}</div><div className="user-info"><strong>{user?.name}</strong><small>{user?.email}</small></div></div>
          <button className="logout-btn" onClick={handleLogout}><LogOut size={17}/> Sign out</button>
        </div>
      </aside>
      <main className="main-area"><header className="topbar"><span className="topbar-kicker">PERSONAL HEALTH ORGANIZER</span><span className="secure-label"><span className="secure-dot"/> Private account</span></header><div className="page-content"><Outlet /></div></main>
    </div>
  );
}
