import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import UserSelectionPage from "./pages/UserSelectionPage";
import EmployeeLoginPage from "./pages/EmployeeLoginPage";
import CustomerLoginPage from "./pages/CustomerLoginPage";
import ForgotPassword from "./pages/ForgotPassword"; // ✅ New import
import Home from "./pages/Home";
import Events from "./pages/Events";
import EventDetails from "./pages/EventDetails";
import Dashboard from "./pages/Dashboard";
import Booking from "./pages/Booking";
import Venue from "./pages/Venue";
import Caterer from "./pages/Caterer";
import Menu from "./pages/Menu";
import Media from "./pages/Media";
import Bill from "./pages/Bill";

const App = () => {
  const [userType, setUserType] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleUserSelection = (type) => {
    console.log("User selected:", type); // Debugging
    setUserType(type);
  };

  const handleLogin = () => {
    console.log("User logged in as:", userType); // Debugging
    setIsAuthenticated(true);
  };

  return (
    <Routes>
      {/* User Selection */}
      <Route path="/" element={<UserSelectionPage onSelectUserType={handleUserSelection} />} />

      {/* Login Pages */}
      <Route path="/employee-login" element={<EmployeeLoginPage onLogin={handleLogin} />} />
      <Route path="/customer-login" element={<CustomerLoginPage onLogin={handleLogin} />} />
      <Route path="/forgot-password" element={<ForgotPassword />} /> {/* ✅ New route */}

      {/* Employee Routes */}
      {isAuthenticated && userType === "employee" ? (
        <>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/events" element={<Events />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="*" element={<Navigate to="/events" />} />
        </>
      ) : null}

      {/* Customer Routes */}
      {isAuthenticated && userType === "customer" ? (
        <>
          <Route path="/booking" element={<Booking />} />
          <Route path="/booking/venue" element={<Venue />} />
          <Route path="/booking/caterer" element={<Caterer />} />
          <Route path="/booking/menu" element={<Menu />} />
          <Route path="/booking/media" element={<Media />} />
          <Route path="/booking/bill" element={<Bill />} />
          <Route path="*" element={<Navigate to="/booking" />} />
        </>
      ) : null}

      {/* Redirect unknown routes to selection */}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default App;
