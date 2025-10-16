import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Menu.css";

const menuItems = {
  Rice: ["Veg/Egg Fried", "Biryani", "Pulao", "Jeera Rice"],
  Bread: ["Naan", "Tandoori", "Lebanese Bread"],
  NonVeg : ["Chicken", "Seafood Mix", "Lamb", "Mutton"],
  Beverages: ["Virgin Mojito", "Magic Moments", "Cold Drinks", "Sparkling Water"],
  Extras: ["Ice Cream", "Sweets", "Cheesecake"]
};

const Menu = () => {
  const navigate = useNavigate();
  const [selectedItems, setSelectedItems] = useState([]);

  const toggleItem = (itemName) => {
    setSelectedItems((prev) =>
      prev.includes(itemName)
        ? prev.filter((item) => item !== itemName)
        : [...prev, itemName]
    );
  };

  return (
    <div className="menu-container">
      <h2 className="menu-title">Select a Menu</h2>
      <div className="menu-card">
        <h3 className="menu-heading">Menu</h3>
        {Object.entries(menuItems).map(([category, items]) => (
          <div key={category}>
            <h4 className="category-title">{category}</h4>
            <div className="menu-section">
              {items.map((item, idx) => (
                <label key={idx} className="menu-item">
                  <input
                    type="checkbox"
                    checked={selectedItems.includes(item)}
                    onChange={() => toggleItem(item)}
                  />
                  {item}
                </label>
              ))}
            </div>
          </div>
        ))}
        <button className="next-button" onClick={() => navigate("/booking/media")}>
          Next
        </button>
      </div>
    </div>
  );
};

export default Menu;
