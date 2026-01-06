 import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin.css";

function AdminBookings() {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);

  /* ================= LOAD ALL BOOKINGS ================= */
  useEffect(() => {
    let allBookings = [];

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("bookingHistory_")) {
        const userEmail = key.replace("bookingHistory_", "");
        const userBookings = JSON.parse(localStorage.getItem(key)) || [];

        userBookings.forEach((b) => {
          allBookings.push({
            email: userEmail,
            ...b
          });
        });
      }
    });

    setBookings(allBookings);
  }, []);

  return (
    <div className="admin-dashboard">

      {/* ===== TOP BAR ===== */}
      <div className="admin-topbar">
        <h2>All Bookings</h2>

        <div className="admin-actions">
          <button onClick={() => navigate("/admin/dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {/* ===== BOOKINGS TABLE ===== */}
      <div className="admin-content">
        {bookings.length === 0 ? (
          <p>No bookings found</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>User Email</th>
                <th>Room</th>
                <th>Check-In</th>
                <th>Check-Out</th>
                <th>Rooms</th>
                <th>Nights</th>
                <th>Amount (₹)</th>
                <th>Status</th>
                <th>Booked On</th>
              </tr>
            </thead>

            <tbody>
              {bookings.map((b, index) => (
                <tr key={index}>
                  <td>{b.email}</td>
                  <td>{b.roomName}</td>
                  <td>{b.checkIn}</td>
                  <td>{b.checkOut}</td>
                  <td>{b.rooms}</td>
                  <td>{b.nights}</td>
                  <td>₹{b.amount}</td>
                  <td className="status-success">PAID</td>
                  <td>{b.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminBookings;
