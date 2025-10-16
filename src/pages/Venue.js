import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Venue.module.css";

const Venue = () => {
  const navigate = useNavigate();
  const [venue, setVenue] = useState("");
  const [location, setLocation] = useState("");
  const [maxCapacity, setMaxCapacity] = useState(0);
  const [cost, setCost] = useState(0);
  const [venueImage, setVenueImage] = useState(""); // State for venue image

  const handleChange = (e) => {
    const selectedVenue = e.target.value;
    setVenue(selectedVenue);

    // Set location, max capacity, cost, and image based on the selected venue
    switch (selectedVenue) {
      case "Lounge":
        setLocation("M Lounge");
        setMaxCapacity(60);
        setCost(20000);
        setVenueImage("/Event.jpg"); // No escape needed
        break;
      case "Conference Hall":
        setLocation("Conference Hall");
        setMaxCapacity(100);
        setCost(18000);
        setVenueImage("/ConfHall.jpg"); // No escape needed
        break;
      case "Auditorium":
        setLocation("Auditorium");
        setMaxCapacity(250);
        setCost(8000);
        setVenueImage("/Conference.jpg"); // No escape needed
        break;
      case "Beach Side":
        setLocation("Beach Side");
        setMaxCapacity(400);
        setCost(25000);
        setVenueImage("/BeachSide.jpg"); // No escape needed
        break;
      case "Terrace":
        setLocation("Terrace");
        setMaxCapacity(150);
        setCost(20000);
        setVenueImage("/Terrace.jpg"); // No escape needed
        break;
      case "Basement":
        setLocation("Banquet Hall");
        setMaxCapacity(250);
        setCost(15000);
        setVenueImage("/BanquetHall.jpg"); // No escape needed
        break;
      default:
        setLocation("");
        setMaxCapacity(0);
        setCost(0);
        setVenueImage(""); // Reset image when no venue is selected
        break;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!venue) {
      alert("Please select a venue!");
      return;
    }

    try {
      const response = await fetch("http://localhost:5001/api/venue/select", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ venue, location, maxCapacity, cost }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Venue selection saved successfully!");
        navigate("/booking/caterer");
      } else {
        alert(data.message || "Error saving venue selection.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong. Please try again later.");
    }
  };

  return (
    <div className={styles.venueContainer}>
      <div className={styles.venueCard}>
        <h2 className={styles.title}>Select a Venue</h2>
        <form onSubmit={handleSubmit} className={styles.venueForm}>
          <div className={styles.radioGroup}>
            <label>
              <input type="radio" name="venue" value="Lounge" required onChange={handleChange} />
              M Lounge - 60 seats (₹20,000)
            </label>
            <label>
              <input type="radio" name="venue" value="Conference Hall" required onChange={handleChange} />
              Conference Hall - 100 seats (₹18,000)
            </label>
            <label>
              <input type="radio" name="venue" value="Auditorium" required onChange={handleChange} />
              Auditorium - 250 seats (₹8,000)
            </label>
            <label>
              <input type="radio" name="venue" value="Beach Side" required onChange={handleChange} />
              Beach Side - 400 seats (₹25,000)
            </label>
            <label>
              <input type="radio" name="venue" value="Terrace" required onChange={handleChange} />
              Terrace - 150 seats (₹20,000)
            </label>
            <label>
              <input type="radio" name="venue" value="Basement" required onChange={handleChange} />
              Banquet Hall - 250 seats (₹15,000)
            </label>
          </div>

          {/* Display the selected venue image */}
          {venueImage && (
            <div className={styles.imageContainer}>
              <img src={venueImage} alt={venue} className={styles.venueImage} />
            </div>
          )}

          <button type="submit" className={styles.submitBtn}>Next</button>
        </form>
      </div>
    </div>
  );
};

export default Venue;
