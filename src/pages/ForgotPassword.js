// src/pages/ForgotPassword.js
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./ForgotPassword.module.css"; // CSS styles for the form

const ForgotPassword = () => {
  const navigate = useNavigate();

  // State to manage form data
  const [formData, setFormData] = useState({
    cust_id: "",
    name: "",
    email: "",
    age: "",
    phone_no: "",
    address: "",
    account_number: "",
    password: "",
  });

  // Handle changes in the form inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5001/api/customers/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();
      alert(result.message); // Show success or error message

      if (response.status === 200) {
        // Redirect to login page after successful registration
        navigate("/customer-login");
      }
    } catch (err) {
      console.error("Error creating account:", err);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className={styles.forgotPasswordContainer}>
      <div className={styles.forgotPasswordBox}>
        <h2>Create an Account</h2>
        <p className={styles.subtext}>Register to start planning your events</p>

        <form onSubmit={handleSubmit} className={styles.forgotPasswordForm}>
          <input
            type="text"
            name="cust_id"
            placeholder="Customer ID"
            value={formData.cust_id}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="number"
            name="age"
            placeholder="Age"
            value={formData.age}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="phone_no"
            placeholder="Phone Number"
            value={formData.phone_no}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <input
            type="text"
            name="account_number"
            placeholder="Account Number"
            value={formData.account_number}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <button type="submit" className={styles.registerBtn}>Register</button>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
