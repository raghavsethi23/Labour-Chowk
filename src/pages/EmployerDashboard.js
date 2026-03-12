// import React from "react";

// function EmployerDashboard() {

//   const workers = [

//     {
//       name:"Ramesh",
//       skill:"Mason",
//       location:"Delhi",
//       phone:"9876543210"
//     },

//     {
//       name:"Suresh",
//       skill:"Electrician",
//       location:"Noida",
//       phone:"9123456780"
//     },

//     {
//       name:"Mukesh",
//       skill:"Plumber",
//       location:"Gurgaon",
//       phone:"9012345678"
//     }

//   ];

//   return (

//     <div className="dashboard">

//       <h2>Available Workers</h2>

//       <div className="worker-grid">

//         {workers.map((worker,index)=>(

//           <div className="worker-card" key={index}>

//             <h3>{worker.name}</h3>

//             <p><b>Skill:</b> {worker.skill}</p>

//             <p><b>Location:</b> {worker.location}</p>

//             <p><b>Phone:</b> {worker.phone}</p>

//             <button>Hire</button>

//           </div>

//         ))}

//       </div>

//     </div>

//   );
// }

// export default EmployerDashboard;


import React from "react";
import "./empdashboard.css";

function EmployerDashboard(){

return(

<div className="dashboard-container">

<h2>Employer Dashboard</h2>

<div className="dashboard-grid">

<div className="card">

<h3>Post Job</h3>

<p>Create new job for workers</p>

<button>Post Job</button>

</div>

<div className="card">

<h3>Find Workers</h3>

<p>Search workers by skill</p>

<button>Find</button>

</div>

<div className="card">

<h3>My Jobs</h3>

<p>Manage posted jobs</p>

<button>View</button>

</div>

<div className="card">

<h3>Messages</h3>

<p>Chat with workers</p>

<button>Open Chat</button>

</div>

</div>

</div>

)

}

export default EmployerDashboard