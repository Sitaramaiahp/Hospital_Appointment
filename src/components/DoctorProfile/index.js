import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import "./index.css";

const DoctorProfile = ({ doctors }) => {
  const { id } = useParams();
  const doctor = doctors.find((doc) => doc.id === Number(id));
  const navigate = useNavigate();

  if (!doctor) return <div>Doctor not found</div>;

  return (
    <div className="profile-container">
      <button onClick={() => navigate(-1)}>← Back</button>
      <img src={doctor.image}  alt={doctor.name} />
      <h2>{doctor.name}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Status:</strong> {doctor.status}</p>
      <p><strong>Experience:</strong> {doctor.experience}</p>
        <p><strong>Education:</strong> {doctor.education}</p>
        <p><strong>Contact:</strong> {doctor.contact.email} | {doctor.contact.phone}</p>
        <p><strong>Bio:</strong> {doctor.bio}</p>
      <h3>Availability Schedule</h3>
      <ul>
        <li>Mon–Fri: 9 AM – 5 PM</li>
        <li>Sat: 10 AM – 2 PM</li>
        <li>Sun: Not Available</li>
      </ul>
      <Link to={`/book/${doctor.id}`} style={{ color: 'greeen', textDecoration: 'none' }}>
        <button className="book-btn">Book Appointment</button>
      </Link>
    </div>
  );
};

export default DoctorProfile;
