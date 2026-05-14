import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from "react-router-dom";
import Home from "./pages/Home";
import Profile from "./pages/Profile";
import Login from "./pages/Login";

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username) => {
    const userData = { username };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <Router>
      <nav style={{ padding: "15px", background: "#fff", borderBottom: "1px solid #e1e8ed", display: "flex", justifyContent: "center", gap: "20px" }}>
        <Link to="/" style={{ color: "#1da1f2", textDecoration: "none", fontWeight: "bold" }}>Inicio</Link>
        {user && <Link to="/profile" style={{ color: "#1da1f2", textDecoration: "none", fontWeight: "bold" }}>Perfil</Link>}
      </nav>
      <Routes>
        <Route path="/login" element={<Login onLogin={login} />} />
        <Route path="/" element={<Home user={user} logout={logout} />} />
        <Route
          path="/profile"
          element={user ? <Profile user={user} /> : <Navigate to="/login" />}
        />
      </Routes>
    </Router>
  );
};

export default App;
