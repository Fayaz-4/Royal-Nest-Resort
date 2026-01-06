 import "../styles/footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* LEFT */}
        <div className="footer-section">
          <h3>Royal Nest Resort</h3>
          <p>
            Experience luxury, comfort, and nature at the heart of Goa.
            Your perfect stay begins here.
          </p>
        </div>

        {/* MIDDLE */}
        <div className="footer-section">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li>
            <li>Rooms</li>
            <li>Facilities</li>
            <li>Tourist Places</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* RIGHT */}
        <div className="footer-section">
          <h4>Contact Us</h4>
          <p>📍 Goa, India</p>
          <p>📞 +91 7396563259</p>
          <p>✉️ shaikfayazbasha79@gmail.com</p>
        </div>
      </div>

      {/* BOTTOM */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Royal Nest Resort. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
