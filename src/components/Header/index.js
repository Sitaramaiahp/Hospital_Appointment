import React from "react";
import "./index.css";

const Header = ({ searchTerm, setSearchTerm }) => (
  <header className="header">
    <h1 className="hospital-name">Anvitha Multispeciality Hospitals</h1>
    <input className="search-input"
      type="text"
      placeholder="Search by name or specialization"
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  </header>
);

export default Header;
