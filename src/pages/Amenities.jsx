import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/amenities.css";

function Amenities() {
  return (
    <>
      <Navbar />

      <div className="amenities-page">
        <h1>Our Amenities</h1>

        <div className="amenities-grid">
          <div className="amenity-card">
            <img src="/images/pool.webp" alt="Swimming Pool" />
            <h3>Swimming Pool</h3>
            <p>Relax and unwind in our luxurious outdoor swimming pool.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/spa.jpg" alt="Spa & Wellness" />
            <h3>Spa & Wellness</h3>
            <p>Rejuvenate your body and mind with our premium spa services.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/restaurant.avif" alt="Restaurant" />
            <h3>Multi-Cuisine Restaurant</h3>
            <p>Enjoy delicious dishes prepared by expert chefs.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/gym.jpg" alt="Gym" />
            <h3>Fitness Center</h3>
            <p>Stay fit during your stay with modern gym facilities.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/wifi.webp" alt="Free WiFi" />
            <h3>Free High-Speed Wi-Fi</h3>
            <p>Stay connected with complimentary high-speed internet.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/parking.jpg" alt="Parking" />
            <h3>Free Parking</h3>
            <p>Secure and spacious parking facility for all guests.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/beach-access.avif" alt="Beach Access" />
            <h3>Private Beach Access</h3>
            <p>Direct access to pristine beaches for a serene experience.</p>
          </div>

          <div className="amenity-card">
            <img src="/images/room-service.webp" alt="Room Service" />
            <h3>24×7 Room Service</h3>
            <p>Enjoy personalized service anytime during your stay.</p>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Amenities;
