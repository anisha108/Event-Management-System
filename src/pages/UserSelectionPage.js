import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./UserSelectionPage.module.css";

const UserSelectionPage = ({ onSelectUserType }) => {
  const [mostPopularVenue, setMostPopularVenue] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMostPopularVenue = async () => {
      try {
        const response = await fetch("/api/popular-venue");
        const data = await response.json();
        setMostPopularVenue(data);
      } catch (error) {
        console.error("Error fetching popular venue:", error);
      }
    };

    fetchMostPopularVenue();
  }, []);

  const handleUserSelect = (userType) => {
    if (!onSelectUserType) {
      console.error("onSelectUserType is undefined!");
      return;
    }

    onSelectUserType(userType);

    if (userType === "employee") {
      navigate("/employee-login");
    } else {
      navigate("/customer-login");
    }
  };

  return (
    <div className={styles.container}>
      {/* Hero Section */}
      <div className={styles.hero}>
        <h1 className={styles.brand}>PLANIFY</h1>
        <h1 className={styles.heroTitle}>Your Perfect Event Starts Here</h1>
        <p className={styles.heroSubtitle}>
          Plan and manage your special occasions with our all-in-one event management platform
        </p>
        <div className={styles.heroBox}>
          <p>Get Started</p>
        </div>
      </div>

      {/* User Selection */}
      <h2 className={styles.title}>Select User Type</h2>
      <p className={styles.subtitle}>
        Please select whether you are an Employee or Customer
      </p>

      <div className={styles.cardContainer}>
        <div
          className={styles.card}
          onClick={() => handleUserSelect("customer")}
        >
          <img src="/customer-icon.jpg" alt="Customer" className={styles.icon} />
          <h3 className={styles.name}>Customer</h3>
          <p>Book events and explore services.</p>
        </div>

        <div
          className={styles.card}
          onClick={() => handleUserSelect("employee")}
        >
          <img src="/employee-icon.jpg" alt="Employee" className={styles.icon} />
          <h3 className={styles.name}>Employee</h3>
          <p>Manage events and oversee bookings.</p>
        </div>
      </div>

      {/* Top Info Section */}
      <section className={styles.infoSection}>
        <h2>All-In-One Event Management</h2>
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <h4>Easy Booking</h4>
            <p>
              Our streamlined booking process makes it simple to plan your event
              from start to finish.
            </p>
          </div>
          <div className={styles.infoCard}>
            <h4>Premium Venues</h4>
            <p>
              Choose from our selection of beautiful, well-equipped venues for
              any occasion.
            </p>
          </div>
          <div className={styles.infoCard}>
            <h4>Expert Support</h4>
            <p>
              Our team of event professionals is ready to assist you every step
              of the way.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Info Section */}
      <section className={styles.infoSection}>
        <h2>Comprehensive Services</h2>
        <div className={styles.infoGrid}>
          <div className={styles.infoCard}>
            <h4>Catering</h4>
            <p>
              Choose from various menu options to delight your guests with
              delicious food and drinks.
            </p>
          </div>
          <div className={styles.infoCard}>
            <h4>Photography & Video</h4>
            <p>
              Capture every special moment with our professional photography
              and videography services.
            </p>
          </div>
          <div className={styles.infoCard}>
            <h4>Entertainment</h4>
            <p>
              From DJs to live bands, we offer entertainment options to keep
              your guests engaged.
            </p>
          </div>
        </div>
      </section>

      {/* Most Popular Venue Section */}
      {mostPopularVenue && (
        <section className={styles.popularVenueSection}>
          <h2 className={styles.title}>Our Most Popular Venue</h2>
          <div className={styles.popularVenue}>
            <span className={styles.popularVenueText}>
              {mostPopularVenue.name}{" "}
            </span>
            <span className={styles.popularVenueHover}>
              (Most Booked Venue)
            </span>
          </div>
        </section>
      )}
    </div>
  );
};

export default UserSelectionPage;
