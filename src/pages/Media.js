import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Media.css';

const Media = () => {
  const navigate = useNavigate();
  const [selectedStudio, setSelectedStudio] = useState(null);
  const [services, setServices] = useState({
    photography: false,
    videography: false,
    albumPrinting: false,
    drone: false,
    crane: false
  });

  const handleCheckboxChange = (event) => {
    setServices({
      ...services,
      [event.target.name]: event.target.checked
    });
  };

  const handleBook = () => {
    if (selectedStudio === null) {
      alert("Please select a media studio.");
      return;
    }

    const selected = studios[selectedStudio];
    const anyServiceSelected = Object.values(services).some(Boolean);

    if (!anyServiceSelected) {
      alert("Please select at least one media service.");
      return;
    }

    const payload = {
      name: selected.name,
      contact: '+91' + selected.contact.slice(-10), // Format contact
      cost: Number(selected.price.replace(/[^\d]/g, '')), // Remove ₹
      ...services
    };

    console.log("📤 Sending payload:", payload);

    fetch("http://localhost:5001/api/media/select", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    })
      .then(async (res) => {
        const text = await res.text();
        console.log("📥 Raw server response:", text);

        try {
          const data = JSON.parse(text);
          console.log("✅ Parsed server response:", data);

          if (data.message === "Media selection saved successfully!") {
            navigate('/booking/bill');
          } else {
            alert("❌ Failed to save media selection. Message: " + data.message);
          }
        } catch (err) {
          console.error("❌ Failed to parse server response as JSON:", err);
          alert("Server returned invalid response. Check console.");
        }
      })
      .catch(error => {
        console.error("❌ Network or server error:", error);
        alert("Something went wrong while saving media selection.");
      });
  };
  
  // After media selection is done successfully
  fetch('http://localhost:5001/api/bill/create', {
    method: 'POST'
  })
    .then(res => res.json())
    .then(data => {
      console.log('Bill created:', data);
      // Optionally navigate to bill summary
      navigate('/booking/bill');
    })
    .catch(err => {
      console.error('Error creating bill:', err);
    });
  

  const studios = [
    {
      name: 'Pixel Studio',
      contact: '0300-1234567',
      price: '₹18,000'
    },
    {
      name: 'Moments Captured',
      contact: '0321-9876543',
      price: '₹22,000'
    },
    {
      name: 'CineFlash',
      contact: '0345-1122334',
      price: '₹20,000'
    }
  ];

  return (
    <div className="media-container">
      <h1 className="media-title">Photo and Film</h1>
      <div className="media-content">
        <div className="studio-section">
          {studios.map((studio, index) => (
            <div
              key={index}
              className={`studio-card ${selectedStudio === index ? 'selected' : ''}`}
              onClick={() => setSelectedStudio(index)}
            >
              <input
                type="checkbox"
                checked={selectedStudio === index}
                onChange={() => setSelectedStudio(index)}
                className="studio-checkbox"
              />
              <div className="studio-info">
                <label>Name:</label>
                <p>{studio.name}</p>
                <label>Contact:</label>
                <p>{studio.contact}</p>
                <label>Package Price:</label>
                <p>{studio.price}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="media-options">
          <label>
            <input
              type="checkbox"
              name="photography"
              checked={services.photography}
              onChange={handleCheckboxChange}
            />
            Photography
          </label>
          <label>
            <input
              type="checkbox"
              name="videography"
              checked={services.videography}
              onChange={handleCheckboxChange}
            />
            Videography
          </label>
          <label>
            <input
              type="checkbox"
              name="albumPrinting"
              checked={services.albumPrinting}
              onChange={handleCheckboxChange}
            />
            Album Printing
          </label>
          <label>
            <input
              type="checkbox"
              name="drone"
              checked={services.drone}
              onChange={handleCheckboxChange}
            />
            Drone
          </label>
          <label>
            <input
              type="checkbox"
              name="crane"
              checked={services.crane}
              onChange={handleCheckboxChange}
            />
            Crane
          </label>
        </div>
      </div>
      <button className="book-button" onClick={handleBook}>
        Proceed to Checkout
      </button>
    </div>
  );
};

export default Media;
