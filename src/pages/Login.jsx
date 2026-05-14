import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onLogin(username);
    navigate("/");
  };

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", padding: "20px", border: "1px solid #e1e8ed", borderRadius: "10px", textAlign: "center" }}>
      <h2 style={{ marginBottom: "20px" }}>Iniciar Sesión</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre de usuario"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: "10px", marginBottom: "20px", borderRadius: "5px", border: "1px solid #ccc", boxSizing: "border-box" }}
        />
        <button type="submit" style={{ width: "100%", padding: "10px", background: "#1da1f2", color: "#fff", border: "none", borderRadius: "20px", cursor: "pointer", fontWeight: "bold" }}>
          Entrar
        </button>
      </form>
    </div>
  );
};

export default Login;
