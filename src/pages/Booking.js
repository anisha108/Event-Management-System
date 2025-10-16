import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./Booking.module.css";

const Booking = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    eventName: "",
    eventType: "",
    date: "",
    time: "",
    guests: "",
    specialRequests: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleBook = (e) => {
    e.preventDefault();

    const currentDate = new Date();
    const selectedDateTime = new Date(`${formData.date}T${formData.time}`);

    if (selectedDateTime <= currentDate) {
      alert("Please select a future time.");
      return;
    }

    fetch("http://localhost:5001/api/events/book", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("Event booked:", data);
        navigate("/booking/venue");
      })
      .catch((err) => {
        console.error("Error booking event:", err);
      });
  };

  return (
    <div className={styles.bookingContainer}>
      <div className={styles.bookingCard}>
        <h2 className={styles.title}>Book an Event</h2>
        <form onSubmit={handleBook} className={styles.bookingForm}>
          <input
            type="text"
            name="eventName"
            placeholder="Event Name"
            required
            onChange={handleChange}
          />
          <select name="eventType" required onChange={handleChange}>
            <option value="">Select Event Type</option>
            <option value="Wedding">Wedding</option>
            <option value="Birthday">Birthday</option>
            <option value="Conference">Conference</option>
            <option value="Other">Other</option>
          </select>
          <input type="date" name="date" required onChange={handleChange} />
          <input type="time" name="time" required onChange={handleChange} />
          <input
            type="number"
            name="guests"
            placeholder="Guests Expected"
            required
            onChange={handleChange}
          />
          <textarea
            name="specialRequests"
            placeholder="Special Requests"
            onChange={handleChange}
          ></textarea>
          <button type="submit" className={styles.submitBtn}>Book</button>
        </form>
      </div>
    </div>
  );
};

export default Booking;
