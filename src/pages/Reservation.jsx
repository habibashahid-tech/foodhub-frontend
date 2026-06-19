import React, { useState } from "react";
import { motion } from "framer-motion";

const Reservation = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "",
    request: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      const res = await fetch(
        "http://localhost:5000/api/reservations",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message);
      }

      alert("Reservation submitted successfully!");

      setFormData({
        name: "",
        email: "",
        date: "",
        time: "",
        guests: "",
        request: "",
      });
    } catch (error) {
      alert(error.message);
    }
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    }

    if (!formData.date) {
      newErrors.date = "Date is required";
    }

    if (!formData.time) {
      newErrors.time = "Time is required";
    }

    if (!formData.guests) {
      newErrors.guests = "Guests required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-3xl mx-auto px-6">

        <h1 className="text-4xl font-bold text-center mb-10">
          Table <span className="text-orange-500">Reservation</span>
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white/5 border border-white/10 p-8 rounded-2xl space-y-5"
        >

          {/* Name */}
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/20 rounded-lg"
          />
          <p className="text-red-500 text-sm">{errors.name}</p>

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/20 rounded-lg"
          />
          <p className="text-red-500 text-sm">{errors.email}</p>

          {/* Date */}
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/20 rounded-lg"
          />

          {/* Time */}
          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/20 rounded-lg"
          />

          {/* Guests */}
          <input
            type="number"
            name="guests"
            placeholder="Guests"
            value={formData.guests}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/20 rounded-lg"
          />

          {/* Request */}
          <textarea
            name="request"
            placeholder="Special Request"
            value={formData.request}
            onChange={handleChange}
            className="w-full p-3 bg-black border border-white/20 rounded-lg"
          />

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full bg-orange-500 hover:bg-orange-600 py-3 rounded-lg font-semibold"
          >
            Reserve Now
          </motion.button>

        </form>

      </div>
    </section>
  );
};

export default Reservation;