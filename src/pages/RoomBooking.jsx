 import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "../styles/roomBooking.css";

function RoomBooking() {
  const { roomId } = useParams();
  const navigate = useNavigate();

  const [room, setRoom] = useState(null);

  const [roomsCount, setRoomsCount] = useState(1);
  const [nights, setNights] = useState(1);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  /* ================= LOAD ROOM FROM LOCAL STORAGE ================= */
  useEffect(() => {
    const storedRooms = localStorage.getItem("adminRooms");

    if (storedRooms) {
      const rooms = JSON.parse(storedRooms);
      const foundRoom = rooms.find(
        (r) => String(r.id) === String(roomId)
      );
      setRoom(foundRoom);
    }
  }, [roomId]);

  if (!room) {
    return <h2 style={{ textAlign: "center" }}>Room not found</h2>;
  }

  const totalAmount = room.price * roomsCount * nights;

  return (
    <>
      <Navbar />

      <div className="booking-layout">
        {/* ================= LEFT SECTION ================= */}
        <div className="booking-left">
          <h2>{room.name}</h2>

          {/* ROOM IMAGES (FROM ADMIN) */}
          <div className="image-grid">
            {(room.images && room.images.length > 0
              ? room.images
              : ["/images/standard.jpg"]
            ).map((img, index) => (
              <img key={index} src={img} alt={room.name} />
            ))}
          </div>

          {/* ROOM FEATURES */}
          <ul className="features">
            <li>✔ Complimentary breakfast</li>
            <li>✔ Free Wi-Fi</li>
            <li>✔ Air conditioning</li>
            <li>✔ {room.type} room</li>
          </ul>
        </div>

        {/* ================= RIGHT SECTION ================= */}
        <div className="booking-right">
          <h3>Booking Details</h3>

          <label>Check-in Date</label>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />

          <label>Check-out Date</label>
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />

          <label>Number of Rooms</label>
          <input
            type="number"
            min="1"
            value={roomsCount}
            onChange={(e) => setRoomsCount(Number(e.target.value))}
          />

          <label>Nights</label>
          <input
            type="number"
            min="1"
            value={nights}
            onChange={(e) => setNights(Number(e.target.value))}
          />

          <div className="price-box">
            <p>Price per night: ₹{room.price}</p>
            <h4>Total Amount: ₹{totalAmount}</h4>
          </div>

           <button
  className="pay-btn"
  onClick={() =>
    navigate("/payment", {
      state: {
        amount: totalAmount,
        roomName: room.name,
        bookingData: {
          checkIn,
          checkOut,
          rooms: roomsCount,
          nights
        }
      }
    })
  }
>
  Pay Now
</button>

        </div>
      </div>
    </>
  );
}

export default RoomBooking;
