 import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/myAccount.css";

function MyAccount() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (user) {
      const key = `bookingHistory_${user.email}`;
      const stored = JSON.parse(localStorage.getItem(key)) || [];
      setBookings(stored);
    }
  }, [user]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("user");
    navigate("/");
  };

  if (!user) {
    return <h2 style={{ textAlign: "center" }}>Not logged in</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="account-page">
        <h2>My Account</h2>

        {/* ================= USER INFO ================= */}
        <div className="account-card">
          <h3>My Profile</h3>
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
        </div>

        {/* ================= BOOKING HISTORY ================= */}
        <div className="account-card">
          <h3>Booking History</h3>

          {bookings.length === 0 ? (
            <p>No bookings yet</p>
          ) : (
            bookings.map((b) => (
              <div key={b.id} className="booking-row">
                <strong>{b.roomName}</strong>
                <small>Check-in: {b.checkIn}</small>
                <small>Check-out: {b.checkOut}</small>
                <small>Rooms: {b.rooms} • Nights: {b.nights}</small>
                <small>Paid: ₹{b.amount}</small>
                <span className="status">Confirmed</span>
              </div>
            ))
          )}
        </div>

        {/* ================= LOGOUT ================= */}
        <div className="account-card logout-card">
          <button onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </>
  );
}

export default MyAccount;
