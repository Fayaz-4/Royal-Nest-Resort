import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "../styles/auth.css";

function ResetPassword() {
  return (
    <>
      <Navbar isLoggedIn={false} />

      <div className="auth-container">
        <div className="auth-card">
          <h2>Reset Password</h2>
          <p>Create a new password for your account</p>

          <form>
            <input
              type="password"
              placeholder="New Password"
              required
            />

            <input
              type="password"
              placeholder="Confirm New Password"
              required
            />

            <button type="submit" className="auth-btn">
              Reset Password
            </button>
          </form>

          <div className="auth-footer">
            <p>
              Back to{" "}
              <Link to="/login">Login</Link>
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

export default ResetPassword;
