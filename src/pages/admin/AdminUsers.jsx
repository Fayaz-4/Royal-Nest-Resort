import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/admin.css";

function AdminUsers() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);

  /* ================= LOAD USERS + BOOKINGS ================= */
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    let finalUsers = [];

    storedUsers.forEach((user) => {
      const bookingKey = `bookingHistory_${user.email}`;
      const bookings = JSON.parse(localStorage.getItem(bookingKey)) || [];

      const totalSpent = bookings.reduce(
        (sum, b) => sum + Number(b.amount || 0),
        0
      );

      finalUsers.push({
        name: user.name,
        email: user.email,
        bookingsCount: bookings.length,
        totalSpent
      });
    });

    setUsers(finalUsers);
  }, []);

  return (
    <div className="admin-dashboard">

      {/* ===== TOP BAR ===== */}
      <div className="admin-topbar">
        <h2>Registered Users</h2>

        <div className="admin-actions">
          <button onClick={() => navigate("/admin/dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {/* ===== USERS TABLE ===== */}
      <div className="admin-content">
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Total Bookings</th>
                <th>Total Spent (₹)</th>
              </tr>
            </thead>

            <tbody>
              {users.map((u, index) => (
                <tr key={index}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>{u.bookingsCount}</td>
                  <td>₹{u.totalSpent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}

export default AdminUsers;
