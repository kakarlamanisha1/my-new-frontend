import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./BookingPage.css"; // Make sure this file exists

function BookingPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    destination: "",
    date: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${formData.name} to ${formData.destination} on ${formData.date}`);
  };

  return (
    <div className="booking-container">
      <h1>Book Your Trip</h1>
      <form onSubmit={handleSubmit} className="booking-form">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="destination"
          placeholder="Destination"
          value={formData.destination}
          onChange={handleChange}
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        <div className="button-group">
          <button type="submit" className="confirm-btn">Confirm Booking</button>
          <button
            type="button"
            className="back-btn"
            onClick={() => navigate("/")}
          >
            ← Back to Home
          </button>
        </div>
      </form>
    </div>
  );
}

export default BookingPage;
