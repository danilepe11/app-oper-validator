import { useTheme } from "../context/ThemeContext";
import "../styles/layout.css";
import logo from "../assets/logo.svg";

const GlobalHeader = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="global-header">
      <div className="header-left">
        <img src={logo} alt="Colsubsidio" className="logo" />
        <div className="header-brand">
          <span className="system-name">| Control Almuerzo</span>
        </div>
      </div>

      <div className="header-actions">
        <button
          type="button"
          onClick={toggleTheme}
          className="theme-button"
          aria-label={theme === "light" ? "Activar modo oscuro" : "Activar modo claro"}
          title={theme === "light" ? "Modo oscuro" : "Modo claro"}
        >
          {theme === "light" ? "Modo oscuro" : "Modo claro"}
        </button>
      </div>
    </header>
  );
};

export default GlobalHeader;