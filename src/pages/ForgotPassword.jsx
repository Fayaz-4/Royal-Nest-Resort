import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "../styles/auth.css";

function ForgotPassword() {
  return (
    <>
      <Navbar isLoggedIn={false} />

      <div className="auth-container">
        <div className="auth-card">
          <h2>Forgot Password</h2>
          <p>Enter your email to reset your password</p>

          <form>
            <input
              type="email"
              placeholder="Email Address"
              required
            />

            <button type="submit" className="auth-btn">
              Send Reset Link
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Remembered your password?{" "}
              <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ForgotPassword;
