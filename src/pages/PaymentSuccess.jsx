 import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function PaymentSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, roomName, bookingData, method } = location.state || {};

  const user = JSON.parse(localStorage.getItem("user"));

  // SAVE BOOKING HISTORY
  if (user && bookingData) {
    const key = `bookingHistory_${user.email}`;
    const prev = JSON.parse(localStorage.getItem(key)) || [];

    localStorage.setItem(
      key,
      JSON.stringify([
        ...prev,
        {
          id: Date.now(),
          roomName,
          amount,
          method,
          status: "Success",
          ...bookingData,
          date: new Date().toLocaleString()
        }
      ])
    );
  }

  return (
    <>
      <Navbar />

      <div className="payment-result success">
        <h1>✅ Payment Successful</h1>
        <p>Room: {roomName}</p>
        <p>Paid: ₹{amount}</p>
        <p>Method: {method}</p>

        <button onClick={() => navigate("/account")}>
          Go to My Account
        </button>
      </div>
    </>
  );
}

export default PaymentSuccess;
