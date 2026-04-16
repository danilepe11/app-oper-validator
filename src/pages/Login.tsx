import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login as loginRequest } from "../api/authService";
import { useAuth } from "../context/AuthContext";
import "../styles/login.css";
import GlobalLayout from "../layouts/GlobalLayout";

type MessageType = "success" | "error" | "warning";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<MessageType>("success");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!username.trim() || !password.trim()) {
      setMessage("Usuario y contraseña son obligatorios.");
      setMessageType("warning");
      return;
    }

    try {
      setIsSubmitting(true);

      const data = await loginRequest({
        username: username.trim(),
        password: password.trim(),
      });

      login(data.access_token);
      setMessage("Inicio de sesión exitoso.");
      setMessageType("success");
      navigate("/home");
    } catch (error: any) {
      if (error.response?.status === 401) {
        setMessage("Usuario o contraseña incorrectos.");
        setMessageType("error");
      } else if (error.response?.status === 403) {
        setMessage("Usuario no autorizado.");
        setMessageType("warning");
      } else {
        setMessage("Error inesperado. Intente nuevamente.");
        setMessageType("error");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <GlobalLayout>
      <div className="login-wrapper">
        <div className="login-center">
          <div className="login-card">
            <h2>Inicia sesión</h2>

            {message && (
              <div className={`login-message ${messageType}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleLogin}>
              <input
                id="username"
                name="username"
                type="text"
                placeholder="Nombre de usuario"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />

              <input
                id="password"
                name="password"
                type="password"
                placeholder="Contraseña"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Ingresando..." : "Iniciar sesión"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </GlobalLayout>
  );
};

export default Login;