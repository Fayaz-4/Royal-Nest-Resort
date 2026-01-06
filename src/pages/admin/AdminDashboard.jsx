 import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "../../styles/admin.css";

function AdminDashboard() {
  const navigate = useNavigate();

  const [totalRooms, setTotalRooms] = useState(0);
  const [totalBookings, setTotalBookings] = useState(0);
  const [totalRevenue, setTotalRevenue] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);

  /* ================= LOAD ANALYTICS ================= */
  useEffect(() => {
    /* ===== ROOMS ===== */
    const rooms = JSON.parse(localStorage.getItem("adminRooms")) || [];
    setTotalRooms(rooms.length);

    /* ===== BOOKINGS + REVENUE ===== */
    let bookingsCount = 0;
    let revenue = 0;

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("bookingHistory_")) {
        const userBookings = JSON.parse(localStorage.getItem(key)) || [];
        bookingsCount += userBookings.length;

        userBookings.forEach((b) => {
          revenue += Number(b.amount || 0);
        });
      }
    });

    setTotalBookings(bookingsCount);
    setTotalRevenue(revenue);

    /* ===== USERS ===== */
    const users = JSON.parse(localStorage.getItem("registeredUsers")) || [];
    setTotalUsers(users.length);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin/login");
  };

  return (
    <div className="admin-dashboard">

      {/* ===== TOP BAR ===== */}
      <div className="admin-topbar">
        <h2>Admin Dashboard</h2>

        <div className="admin-actions">
          <button onClick={() => navigate("/admin/rooms")}>
            Manage Rooms
          </button>

          <button onClick={() => navigate("/admin/tourist")}>
            Manage Tourist Places
          </button>

          <button onClick={() => navigate("/admin/bookings")}>
            View Bookings
          </button>
          <button onClick={() => navigate("/admin/users")}>
             View Users
          </button>
          <button onClick={() => navigate("/admin/analytics")}>
             View Analytics
          </button>


          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* ===== ANALYTICS ===== */}
      <div className="admin-analytics">
        <div className="analytics-card">
          <h3>Total Rooms</h3>
          <p>{totalRooms}</p>
        </div>

        <div className="analytics-card">
          <h3>Total Bookings</h3>
          <p>{totalBookings}</p>
        </div>

        <div className="analytics-card">
          <h3>Total Revenue</h3>
          <p>₹{totalRevenue}</p>
        </div>

        <div className="analytics-card">
          <h3>Total Users</h3>
          <p>{totalUsers}</p>
        </div>
      </div>
 

    </div>
  );
}

export default AdminDashboard;
