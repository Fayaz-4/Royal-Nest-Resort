import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
} from "chart.js";
import "../../styles/admin.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend
);

function AdminAnalytics() {
  const navigate = useNavigate();

  const [roomLabels, setRoomLabels] = useState([]);
  const [bookingCounts, setBookingCounts] = useState([]);
  const [revenueData, setRevenueData] = useState([]);

  /* ================= LOAD ANALYTICS ================= */
  useEffect(() => {
    let roomStats = {};

    Object.keys(localStorage).forEach((key) => {
      if (key.startsWith("bookingHistory_")) {
        const bookings = JSON.parse(localStorage.getItem(key)) || [];

        bookings.forEach((b) => {
          if (!roomStats[b.roomName]) {
            roomStats[b.roomName] = {
              count: 0,
              revenue: 0
            };
          }

          roomStats[b.roomName].count += 1;
          roomStats[b.roomName].revenue += Number(b.amount || 0);
        });
      }
    });

    setRoomLabels(Object.keys(roomStats));
    setBookingCounts(Object.values(roomStats).map(r => r.count));
    setRevenueData(Object.values(roomStats).map(r => r.revenue));
  }, []);

  /* ================= CHART DATA ================= */
  const bookingsChart = {
    labels: roomLabels,
    datasets: [
      {
        label: "Total Bookings",
        data: bookingCounts,
        backgroundColor: "#4CAF50"
      }
    ]
  };

  const revenueChart = {
    labels: roomLabels,
    datasets: [
      {
        label: "Revenue (₹)",
        data: revenueData,
        backgroundColor: "#f6b365"
      }
    ]
  };

  return (
    <div className="admin-dashboard">

      {/* ===== TOP BAR ===== */}
      <div className="admin-topbar">
        <h2>Analytics</h2>

        <div className="admin-actions">
          <button onClick={() => navigate("/admin/dashboard")}>
            ← Back to Dashboard
          </button>
        </div>
      </div>

      {/* ===== CHARTS ===== */}
      <div className="admin-content">

        {roomLabels.length === 0 ? (
          <p>No booking data available</p>
        ) : (
          <>
            <div className="analytics-chart">
              <h3>Bookings per Room</h3>
              <Bar data={bookingsChart} />
            </div>

            <div className="analytics-chart">
              <h3>Revenue per Room</h3>
              <Bar data={revenueChart} />
            </div>
          </>
        )}

      </div>
    </div>
  );
}

export default AdminAnalytics;
