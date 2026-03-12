// import React from "react";
// import { Link } from "react-router-dom";

// function Navbar() {
//   return (
//     <nav className="navbar">

//       <div className="logo">
//         Labour<span>Chowk</span>
//       </div>

//       <ul className="menu">
//         <li><Link to="/">Home</Link></li>
//         <li><Link to="/worker-register">Find Workers</Link></li>
//         <li><Link to="/dashboard">Find Jobs</Link></li>
//         <li><Link to="/about">About</Link></li>
//       </ul>

//       <div className="auth">
//         <button className="signin">Sign In</button>
//         <button className="start">Get Started</button>
//       </div>

//     </nav>
//   );
// }

// export default Navbar;


import React from "react";
import logo from "../assets/LabourChowk Logo.png";
import "../App.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo-section">
        <img src={logo} alt="logo" className="logo-img" />
        <h2 className="logo-text">LabourChowk</h2>
      </div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/workers">Find Workers</a></li>
        <li><a href="/jobs">Find Jobs</a></li>
        <li><a href="/about">About</a></li>
      </ul>

      <div className="nav-buttons">
        <button className="signin">Sign In</button>
        <button className="get-started">Get Started</button>
      </div>

    </nav>
  );
}

export default Navbar;