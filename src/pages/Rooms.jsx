 import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import RoomCard from "../components/RoomCard";
import "../styles/rooms.css";

function Rooms() {
  const [rooms, setRooms] = useState([]);

  /* ================= LOAD ROOMS FROM LOCAL STORAGE ================= */
  useEffect(() => {
    const storedRooms = localStorage.getItem("adminRooms");

    if (storedRooms) {
      setRooms(JSON.parse(storedRooms));
    }
  }, []);

  return (
    <>
      <Navbar />

      <section className="rooms-section">
        <h2>Our Rooms</h2>

        <div className="rooms-grid">
          {rooms.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              No rooms available at the moment.
            </p>
          ) : (
            rooms.map((room) => (
              <RoomCard
                key={room.id}
                roomId={room.id}
                image={room.images?.[0] || "/images/standard.jpg"}
                title={room.name}
                description={`Comfortable ${room.type} room with premium amenities.`}
                price={`₹${room.price} / night`}
              />
            ))
          )}
        </div>
      </section>
    </>
  );
}

export default Rooms;
