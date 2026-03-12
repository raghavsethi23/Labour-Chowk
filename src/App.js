// import Navbar from "./components/Navbar"
// import Hero from "./components/Hero"
// import Skills from "./components/Skills"
// import Benefits from "./components/Benefits"
// import Features from "./components/Features"
// import Steps from "./components/Steps"
// import Footer from "./components/Footer"

// function App(){

// return(

// <div>

// <Navbar/>
// <Hero/>
// <Skills/>
// <Benefits/>
// <Features/>
// <Steps/>
// <Footer/>

// </div>

// )

// }

// export default App;



import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Benefits from "./components/Benefits";
import Steps from "./components/Steps";
import Footer from "./components/Footer";

import WorkerRegister from "./pages/WorkerRegister";
import EmployerDashboard from "./pages/EmployerDashboard";

import "./index.css";

function Home() {
  return (
    <>
      <Hero/>
      <Skills/>
      <Benefits/>
      <Steps/>
    </>
  );
}

function App() {
  return (
    <Router>

      <Navbar/>

      <Routes>

        <Route path="/" element={<Home/>} />

        <Route path="/worker-register" element={<WorkerRegister/>} />

        <Route path="/dashboard" element={<EmployerDashboard/>} />

      </Routes>

      <Footer/>

    </Router>
  );
}

export default App;