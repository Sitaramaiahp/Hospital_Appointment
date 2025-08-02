import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./index.css";

const BookAppointment = ({ doctors }) => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === Number(id));

  const [form, setForm] = useState({ name: "", email: "", datetime: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };


  if (!doctor) return <div>Doctor not found</div>;

  return (
    <div className="book-form">
      <h2>Book Appointment with {doctor.name}</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Patient Name" required onChange={handleChange} />
          <input name="email" type="email" placeholder="Email" required onChange={handleChange} />
          <input name="datetime" type="datetime-local" required onChange={handleChange} />
          <button type="submit">Confirm Booking</button>
        </form>
      ) : (
        <div className="confirmation">
          <h3>Appointment Confirmed!</h3>
          <p>Thank you, {form.name}. We'll see you on {new Date(form.datetime).toLocaleString()}.</p>
        </div>
      )}
    </div>
  );
};

export default BookAppointment;
