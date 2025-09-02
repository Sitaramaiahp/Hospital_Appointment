import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./components/Home";
import DoctorProfile from "./components/DoctorProfile";
import BookAppointment from "./components/BookAppointment";

import { doctorsData } from "./data/doctorsData";
import "./App.css";
import Footer from "./components/Footer/Footer";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = doctorsData.filter((doctor) => {
    const term = searchTerm.toLowerCase();
    return (
      doctor.name.toLowerCase().includes(term) ||
      doctor.specialization.toLowerCase().includes(term)
    );
  });

  return (
    <Router>
      <div className="App">
        <Header searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <div className="main-content">
          <Routes>
            <Route path="/" element={<Home doctors={filteredDoctors} />} />
            <Route path="/doctor/:id" element={<DoctorProfile doctors={doctorsData} />} />
            <Route path="/book/:id" element={<BookAppointment doctors={doctorsData} />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}

export default App;


