import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold">Welcome to Event Management</h1>
      <p>Manage and explore events with ease.</p>
      <Link to="/events" className="text-blue-500">View Events</Link>
    </div>
  );
};

export default Home;