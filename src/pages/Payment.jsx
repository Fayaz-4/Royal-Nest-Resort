 import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, roomName, bookingData } = location.state || {};

  if (!amount) {
    return <h2 style={{ textAlign: "center" }}>No payment data found</h2>;
  }

  const handlePayment = (method) => {
    // simulate payment delay
    setTimeout(() => {
      const success = Math.random() > 0.2; // 80% success rate

      if (success) {
        navigate("/payment-success", {
          state: {
            amount,
            roomName,
            bookingData,
            method
          }
        });
      } else {
        navigate("/payment-failure", {
          state: {
            amount,
            roomName
          }
        });
      }
    }, 2000);
  };

  return (
    <>
      <Navbar />

      <div className="payment-container">
        <div className="payment-card">
          <h2>Payment</h2>

          <div className="payment-summary">
            <p><strong>Room:</strong> {roomName}</p>
            <p><strong>Total Amount:</strong> ₹{amount}</p>
          </div>

          <h3>Select Payment Method</h3>

          <div className="payment-options">
            <button
              className="payment-btn phonepe"
              onClick={() => handlePayment("PhonePe")}
            >
              Pay with PhonePe
            </button>

            <button
              className="payment-btn gpay"
              onClick={() => handlePayment("Google Pay")}
            >
              Pay with Google Pay
            </button>

            <button
              className="payment-btn card"
              onClick={() => handlePayment("Card")}
            >
              Pay with Card
            </button>
          </div>

          <p style={{ marginTop: "15px", opacity: 0.7 }}>
            Redirecting to payment app…
          </p>
        </div>
      </div>
    </>
  );
}

export default Payment;
