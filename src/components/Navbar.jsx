 import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const navigate = useNavigate();

  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const user = JSON.parse(localStorage.getItem("user")) || {
    name: "Guest User",
    email: "guest@royalnest.com",
  };

  // Temporary booking history (frontend only)
  const bookings = [
    {
      room: "Family Room",
      price: "₹7,500",
      checkIn: "10 Oct 2025",
      checkOut: "12 Oct 2025",
    },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    setMenuOpen(false);
    setAccountOpen(false);
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* LOGO + NAME */}
      <div className="nav-brand">
        <span>Royal Nest Resort</span>
      </div>

      {/* HAMBURGER ICON */}
      <div
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* NAV LINKS */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li>
          <Link to="/" onClick={handleLinkClick}>Home</Link>
        </li>

        <li>
          <Link to="/rooms" onClick={handleLinkClick}>Rooms</Link>
        </li>

        <li>
          <Link to="/amenities" onClick={handleLinkClick}>Amenities</Link>
        </li>

        <li>
          <Link to="/about" onClick={handleLinkClick}>About</Link>
        </li>

        {!isLoggedIn ? (
          <li>
            <Link to="/login" onClick={handleLinkClick}>Login</Link>
          </li>
        ) : (
          <li className="account-menu">
            {/* My Account Navbar Item */}
     <Link
  to="/account"
  onClick={handleLinkClick}
  className="nav-account"
>
  My Account
</Link>

            {/* My Account Dropdown */}
            {accountOpen && (
              <div className="account-dropdown">

                {/* SECTION 1: USER INFO */}
                <div className="account-section">
                  <h4>User Information</h4>
                  <p><strong>{user.name}</strong></p>
                  <p>{user.email}</p>
                </div>

                {/* SECTION 2: BOOKINGS */}
                <div className="account-section">
                  <h4>Booking History</h4>
                  {bookings.length === 0 ? (
                    <p style={{ fontSize: "13px" }}>No bookings yet</p>
                  ) : (
                    bookings.map((b, i) => (
                      <div key={i} className="booking-item">
                        <p>{b.room}</p>
                        <small>{b.price}</small>
                        <small>{b.checkIn} → {b.checkOut}</small>
                      </div>
                    ))
                  )}
                </div>

                {/* SECTION 3: LOGOUT */}
                <div className="account-section logout-section">
                  <button onClick={handleLogout}>Logout</button>
                </div>

              </div>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
