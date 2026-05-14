import { Link } from "react-router-dom";

const Profile = ({ user }) => {
  return (
    <div style={{ maxWidth: "600px", margin: "50px auto", padding: "20px", border: "1px solid #e1e8ed", borderRadius: "10px", textAlign: "center" }}>
      <h1 style={{ marginBottom: "20px" }}>Perfil de Usuario</h1>
      {user && (
        <div style={{ marginBottom: "30px" }}>
          <p style={{ fontSize: "1.2rem", fontWeight: "bold" }}>@{user.username}</p>
          <p style={{ color: "#657786" }}>Miembro verificado de este clon de Twitter.</p>
        </div>
      )}
      <Link to="/" style={{ color: "#1da1f2", textDecoration: "none", fontWeight: "bold" }}>Volver al Inicio</Link>
    </div>
  );
};

export default Profile;
