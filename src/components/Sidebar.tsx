import { NavLink, useNavigate } from "react-router-dom";
import {
  House,
  Users,
  ShieldCheck,
  FileSpreadsheet,
  LogOut,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import "../styles/sidebar.css";

const navigationItems = [
  {
    to: "/home",
    label: "Inicio",
    icon: House,
  },
  {
    to: "/persons",
    label: "Personas",
    icon: Users,
  },
  {
    to: "/authorizations",
    label: "Autorizaciones",
    icon: ShieldCheck,
  },
  {
    to: "/upload",
    label: "Cargar Excel",
    icon: FileSpreadsheet,
  },
];

const Sidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <aside className="sidebar" aria-label="Navegación principal">
      <div className="sidebar-top">
        <p className="sidebar-caption">Módulos</p>

        <nav className="sidebar-nav">
          <ul className="sidebar-menu">
            {navigationItems.map(({ to, label, icon: Icon }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  className={({ isActive }) =>
                    `sidebar-link ${isActive ? "sidebar-link-active" : ""}`
                  }
                >
                  <span className="sidebar-icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="sidebar-label">{label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <button type="button" onClick={handleLogout} className="sidebar-logout">
        <LogOut size={18} />
        <span>Cerrar sesión</span>
      </button>
    </aside>
  );
};

export default Sidebar;