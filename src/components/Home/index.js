import React from "react";
import { Link } from "react-router-dom";
import "./index.css";

const Home = ({ doctors }) => (
  <div className="home">
    <h2 className="home-title">Doctors</h2>
    <div className="doctor-list">
      {doctors.map((doctor) => (
        <Link to={`/doctor/${doctor.id}`}  key={doctor.id} className="doctor-card">
          <img src={doctor.image} alt={doctor.name} className="doctor-img"/>
          <div className="doctor-info">
            <h3>{doctor.name}</h3>
            <p>{doctor.specialization}</p>
            <p className={`availability ${doctor.status.replace(/\s/g, "-").toLowerCase()}`}>
              {doctor.status}
            </p>
          </div>
        </Link>
      ))}
    </div>
  </div>
);

export default Home;

