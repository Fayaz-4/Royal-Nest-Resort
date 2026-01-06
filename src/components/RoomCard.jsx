 import "../styles/rooms.css";
import { Link } from "react-router-dom";

function RoomCard({ roomId, image, title, description, price }) {
  return (
    <div className="room-card">
      <img src={image} alt={title} />

      <div className="room-card-content">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="room-price">{price}</span>

        <Link to={`/booking/${roomId}`}>
          <button className="room-btn">Book Now</button>
        </Link>
      </div>
    </div>
  );
}

export default RoomCard;
