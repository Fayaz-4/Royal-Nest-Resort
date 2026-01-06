 import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function PaymentFailure() {
  const navigate = useNavigate();
  const location = useLocation();
  const { amount, roomName } = location.state || {};

  return (
    <>
      <Navbar />

      <div className="payment-result failure">
        <h1>❌ Payment Failed</h1>
        <p>Room: {roomName}</p>
        <p>Amount: ₹{amount}</p>

        <button onClick={() => navigate(-1)}>
          Try Again
        </button>
      </div>
    </>
  );
}

export default PaymentFailure;
