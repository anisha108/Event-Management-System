// CustomerLoginPage.js
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faLock } from "@fortawesome/free-solid-svg-icons";
import styles from "./CustomerLoginPage.module.css";

const CustomerLoginPage = ({ onLogin }) => {
  const [cust_id, setCustId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = (event) => {
    event.preventDefault();

    // Call backend API to validate login
    fetch("http://localhost:5001/api/customers/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ cust_id, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message === "Login successful") {
          onLogin("customer"); // Optional, to track login status
          navigate("/booking"); // Redirect to booking page
        } else {
          setError(data.message); // Show error if login fails
        }
      })
      .catch((err) => {
        console.error("Error during login:", err);
        setError("An error occurred. Please try again later.");
      });
  };

  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <div className={styles.loginImage}>
          <img src="/Cus-icon.png" alt="Login" />
        </div>

        <div className={styles.loginForm}>
          <h2>Customer Login</h2>
          <form onSubmit={handleLogin}>
            {error && <div className={styles.error}>{error}</div>}

            <div className={styles.inputGroup}>
              <FontAwesomeIcon icon={faUser} className={styles.icon} />
              <input
                type="text"
                placeholder="Customer ID"
                value={cust_id}
                onChange={(e) => setCustId(e.target.value)}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <FontAwesomeIcon icon={faLock} className={styles.icon} />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className={styles.loginButton}>
              LOGIN
            </button>

            <p className={styles.forgotPassword}>
              <Link to="/forgot-password">New Here Sign up?</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CustomerLoginPage;
