 import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/auth.css";

function AdminLogin() {
  const navigate = useNavigate();
  const storedAdmin = JSON.parse(localStorage.getItem("admin"));

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (
      storedAdmin &&
      email === storedAdmin.email &&
      password === storedAdmin.password
    ) {
      localStorage.setItem("isAdminLoggedIn", "true");
      navigate("/admin/dashboard");
    } else {
      alert("Invalid admin credentials");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Login</h2>
        <p>Manage your hotel</p>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit" className="auth-btn">
            Login
          </button>
        </form>

        <div className="auth-footer">
          <p>
            New admin?{" "}
            <Link to="/admin/register">Register Hotel</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
