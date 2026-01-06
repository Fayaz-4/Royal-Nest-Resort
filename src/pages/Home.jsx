 import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Navbar from "../components/Navbar";
import RoomCard from "../components/RoomCard";
import Footer from "../components/Footer";

import "../styles/home.css";

function Home() {
  const [rooms, setRooms] = useState([]);
  const [touristPlaces, setTouristPlaces] = useState([]);

  /* ================= LOAD ROOMS FROM ADMIN ================= */
  useEffect(() => {
    const storedRooms = localStorage.getItem("adminRooms");
    if (storedRooms) {
      setRooms(JSON.parse(storedRooms));
    }
  }, []);

  /* ================= LOAD TOURIST PLACES FROM ADMIN ================= */
  useEffect(() => {
    const storedTourist = localStorage.getItem("adminTourist");
    if (storedTourist) {
      setTouristPlaces(JSON.parse(storedTourist));
    }
  }, []);

  return (
    <div className="home-page">
      <Navbar />

      {/* ================= HERO SECTION ================= */}
      <section
        className="hero"
        style={{
          backgroundImage: "url('/images/home-hero.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="hero-content">
          <h1>Welcome to Royal Nest Resort</h1>
          <p>Where Luxury Meets Comfort</p>
        </div>
      </section>

      {/* ================= FEATURED ROOMS ================= */}
      <section className="rooms-section">
        <h2>Our Popular Rooms</h2>

        <div className="rooms-grid">
          {rooms.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              No rooms available at the moment
            </p>
          ) : (
            rooms.slice(0, 3).map((room) => (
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

      {/* ================= TOURIST ATTRACTIONS ================= */}
      <section className="tourist-section">
        <h2>Nearby Tourist Attractions</h2>

        <div className="tourist-grid">
          {touristPlaces.length === 0 ? (
            <p style={{ textAlign: "center" }}>
              No tourist attractions available
            </p>
          ) : (
            touristPlaces.map((place) => (
              <div className="tourist-card" key={place.id}>
                <img
                  src={place.images?.[0] || "/images/default-tourist.jpg"}
                  alt={place.name}
                />

                <h3>{place.name}</h3>
                <p>{place.speciality}</p>

                <Link to={`/tourist/${place.id}`}>
                  <button>View Details</button>
                </Link>
              </div>
            ))
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;
