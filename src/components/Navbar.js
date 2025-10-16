import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="p-4 bg-gray-800 text-white flex justify-between">
      <h1 className="text-xl font-bold">Event Manager</h1>
      <div>
        <Link to="/" className="px-3">Home</Link>
        <Link to="/events" className="px-3">Events</Link>
        <Link to="/dashboard" className="px-3">Dashboard</Link>
      </div>
    </nav>
  );
};

export default Navbar;