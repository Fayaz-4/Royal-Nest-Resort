 import Navbar from "../components/Navbar";
import { Link, useNavigate } from "react-router-dom";
import "../styles/auth.css";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // TEMP login simulation (frontend only)
    localStorage.setItem("isLoggedIn", "true");

    // Store user info for My Account
    localStorage.setItem(
      "user",
      JSON.stringify({
        name: "Royal Guest",
        email: "guest@royalnest.com"
      })
    );

    navigate("/"); // redirect to home
  };

  return (
    <>
      <Navbar isLoggedIn={false} />

      <div className="auth-container">
        <div className="auth-card">
          <h2>Login</h2>
          <p>Welcome back to Royal Nest Resort</p>

          <form onSubmit={handleLogin}>
            <input type="email" placeholder="Email Address" required />
            <input type="password" placeholder="Password" required />

            <div className="auth-links">
              <Link to="/forgot-password">Forgot Password?</Link>
            </div>

            <button type="submit" className="auth-btn">
              Login
            </button>
          </form>

          <div className="auth-footer">
            <p>
              New user? <Link to="/register">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
