import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../../styles/auth.css";

function AdminRegister() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    hotelName: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save admin details
    localStorage.setItem("admin", JSON.stringify(form));
    localStorage.setItem("isAdminLoggedIn", "true");

    navigate("/admin/dashboard");
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Admin Registration</h2>
        <p>Register your hotel</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Admin Name"
            required
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            type="email"
            placeholder="Email Address"
            required
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            required
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            required
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />

          <input
            type="text"
            placeholder="Hotel Name"
            required
            onChange={(e) => setForm({ ...form, hotelName: e.target.value })}
          />

          <button type="submit" className="auth-btn">
            Register Admin
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Already registered?{" "}
            <Link to="/admin/login">Admin Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default AdminRegister;
