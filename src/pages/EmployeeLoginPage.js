// EmployeeLoginPage.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLock } from "@fortawesome/free-solid-svg-icons";
import styles from "./EmployeeLoginPage.module.css"; // Import CSS Module

const EmployeeLoginPage = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // Error state
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();

    // Call backend API to validate login
    fetch("http://localhost:5001/api/employees/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.message === "Login successful") {
          onLogin("employee"); // Set user type as employee
          navigate("/events"); // Redirect to events page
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
          <img src="/emp-icon.jpg" alt="Login" />
        </div>

        <div className={styles.loginForm}>
          <h2>Employee Login</h2>
          <form onSubmit={handleSubmit}>
            {error && <div className={styles.error}>{error}</div>} {/* Display error */}

            <div className={styles.inputGroup}>
              <FontAwesomeIcon icon={faEnvelope} className={styles.icon} />
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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
          </form>
        </div>
      </div>
    </div>
  );
};

export default EmployeeLoginPage;
