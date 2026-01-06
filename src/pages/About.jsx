import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/about.css";

function About() {
  return (
    <>
      <Navbar />

      <div className="about-page">
        {/* HERO */}
        <section className="about-hero">
          <h1>About Royal Nest Resort</h1>
          <p>Experience comfort, luxury, and nature in the heart of Goa</p>
        </section>

        {/* INTRO */}
        <section className="about-section">
          <h2>Who We Are</h2>
          <p>
            Royal Nest Resort is a premium beachfront resort located in Goa,
            designed to provide guests with an unforgettable stay combining
            luxury, comfort, and natural beauty. Our resort offers elegant
            accommodations, world-class amenities, and personalized services
            for families, couples, and travelers.
          </p>
        </section>

        {/* VISION & MISSION */}
        <section className="about-section split">
          <div>
            <h2>Our Vision</h2>
            <p>
              To become one of Goa’s most loved resorts by delivering
              exceptional hospitality and memorable experiences to every guest.
            </p>
          </div>

          <div>
            <h2>Our Mission</h2>
            <p>
              To provide comfortable stays, warm hospitality, and premium
              services while maintaining a strong connection with nature.
            </p>
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="about-section">
          <h2>Why Choose Royal Nest Resort?</h2>
          <ul className="about-list">
            <li>✔ Prime location near Goa’s famous beaches</li>
            <li>✔ Spacious rooms and luxury villas</li>
            <li>✔ Family-friendly and couple-friendly environment</li>
            <li>✔ Modern amenities and 24×7 services</li>
            <li>✔ Easy access to tourist attractions</li>
          </ul>
        </section>
      </div>

      <Footer />
    </>
  );
}

export default About;
