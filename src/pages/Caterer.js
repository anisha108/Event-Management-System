import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Caterer.css";

const caterers = [
  {
    name: "Delicious Bites",
    contact: "123-456-7890",
    speciality: "Italian Cuisine",
    price: "₹30000",
  },
  {
    name: "Royal Feast",
    contact: "987-654-3210",
    speciality: "Indian Cuisine",
    price: "₹25000",
  },
  {
    name: "Ocean Flavors",
    contact: "555-888-1212",
    speciality: "Seafood Special",
    price: "₹15000",
  },
  {
    name: "Kavita's Kitchen",
    contact: "971-421-7152",
    speciality: "Homemade Special",
    price: "₹10000",
  },
  {
    name: "Tandoor Express",
    contact: "982-451-6621",
    speciality: "Indian Delicacies",
    price: "₹22000",
  },
  {
    name: "Baker's Delight Catering",
    contact: "915-846-3721",
    speciality: "Gourmet Desserts",
    price: "₹12000",
  },
];

const Caterer = () => {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null);

  const handleSelect = (index) => {
    setSelected(index);
  };

  const handleNext = async () => {
    if (selected !== null) {
      const cat = caterers[selected];

      const response = await fetch("http://localhost:5001/api/caterer/select", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: cat.name,
          contact: cat.contact,
          specialty: cat.speciality,
          charges: Number(cat.price.replace(/[^\d]/g, "")),
        }),
      });

      const result = await response.json();

      if (response.ok) {
        navigate("/booking/menu");
      } else {
        alert(result.message || "Failed to save caterer selection");
      }
    }
  };

  return (
    <div className="caterer-container">
      <h2 className="title">Select a Caterer</h2>
      <div className="caterer-list">
        {caterers.map((cat, index) => (
          <div
            className={`caterer-card ${selected === index ? "selected" : ""}`}
            key={index}
            onClick={() => handleSelect(index)}
          >
            <div className="caterer-details">
              <label>Name</label>
              <p>{cat.name}</p>

              <label>Contact</label>
              <p>{cat.contact}</p>

              <label>Speciality</label>
              <p>{cat.speciality}</p>

              <label>Price</label>
              <p>{cat.price}</p>
            </div>
          </div>
        ))}
      </div>
      <button
        className="next-button"
        disabled={selected === null}
        onClick={handleNext}
      >
        Next
      </button>
    </div>
  );
};

export default Caterer;
