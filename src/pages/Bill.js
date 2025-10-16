import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Bill.module.css'; // Import the CSS module

const Bill = () => {
  const [billData, setBillData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Hook for navigation

  useEffect(() => {
    // Fetch the latest bill summary data from the backend API using native Fetch
    fetch('http://localhost:5001/api/bill/summary/latest')
      .then((response) => {
        if (!response.ok) {
          // Handle response errors
          throw new Error('Failed to fetch data');
        }
        return response.json(); // Parse JSON data
      })
      .then((data) => {
        setBillData(data); // Set the fetched data to state
        setLoading(false); // Set loading to false once data is fetched
      })
      .catch((err) => {
        setError(err.message); // Handle errors
        setLoading(false);
      });
  }, []);

  // Render loading state while data is being fetched
  if (loading) {
    return <div className={styles.loading}>Loading...</div>;
  }

  // Render error message if an error occurs
  if (error) {
    return <div className={styles.error}>Error: {error}</div>;
  }

  // Handle Confirm Bill click and navigate back to the User Selection page
  const handleConfirm = () => {
    // Show a popup to confirm booking
    alert('Booking Confirmed!');

    // Navigate back to the User Selection Page
    navigate('/'); // Assuming the User Selection Page route is '/'
  };

  // Render bill summary if data is available
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Bill Summary</h1>

      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.section}>
            <h2 className={styles.subheading}>Event Details</h2>
            <p><strong>Event Name:</strong> {billData.eventDetails.eventName}</p>
            <p><strong>Event Type:</strong> {billData.eventDetails.eventType}</p>
            <p><strong>Event Date:</strong> {billData.eventDetails.eventDate}</p>
            <p><strong>Event Time:</strong> {billData.eventDetails.eventTime}</p>
            <p><strong>Guests:</strong> {billData.eventDetails.guests}</p>
          </div>

          <div className={styles.section}>
            <h2 className={styles.subheading}>Venue Details</h2>
            <p><strong>Name:</strong> {billData.venueDetails.name}</p>
            <p><strong>Capacity:</strong> {billData.venueDetails.capacity}</p>
            <p><strong>Price:</strong> ₹{billData.venueDetails.price}</p>
          </div>

          <div className={styles.section}>
            <h2 className={styles.subheading}>Catering Details</h2>
            <p><strong>Menu:</strong> {billData.cateringDetails.menu}</p>
            <p><strong>Caterer Name:</strong> {billData.cateringDetails.catererName}</p>
            <p><strong>Cost:</strong> ₹{billData.cateringDetails.cost}</p>
          </div>

          <div className={styles.section}>
            <h2 className={styles.subheading}>Media Details</h2>
            <p><strong>Media Name:</strong> {billData.mediaDetails.mediaName}</p>
            <p><strong>Cost:</strong> ₹{billData.mediaDetails.cost}</p>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.section}>
            <h2 className={styles.subheading}>Total Amount</h2>
            <p><strong>Subtotal:</strong> ₹{billData.totalAmount.subtotal}</p>
            <p><strong>Tax (8.25%):</strong> ₹{billData.totalAmount.tax}</p>
            <p><strong>Total:</strong> ₹{billData.totalAmount.total}</p>
          </div>

          <button className={styles.confirmButton} onClick={handleConfirm}>
            Confirm Bill
          </button>
        </div>
      </div>
    </div>
  );
};

export default Bill;
