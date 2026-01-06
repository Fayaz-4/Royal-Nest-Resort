 import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import "../styles/touristDetails.css";

function TouristDetails() {
  const { placeId } = useParams();
  const [place, setPlace] = useState(null);

  /* ================= LOAD TOURIST PLACE FROM ADMIN ================= */
  useEffect(() => {
    const storedTourist = localStorage.getItem("adminTourist");

    if (storedTourist) {
      const touristPlaces = JSON.parse(storedTourist);

      const foundPlace = touristPlaces.find(
        (p) => String(p.id) === String(placeId)
      );

      setPlace(foundPlace);
    }
  }, [placeId]);

  if (!place) {
    return <h2 style={{ textAlign: "center" }}>Place not found</h2>;
  }

  return (
    <>
      <Navbar />

      <div className="tourist-details">
        <h1>{place.name}</h1>
        <h3>{place.speciality}</h3>
        <p>{place.description}</p>

        <div className="gallery">
          {place.images && place.images.length > 0 ? (
            place.images.map((img, index) => (
              <img key={index} src={img} alt={place.name} />
            ))
          ) : (
            <p>No images available</p>
          )}
        </div>
      </div>
    </>
  );
}

export default TouristDetails;
