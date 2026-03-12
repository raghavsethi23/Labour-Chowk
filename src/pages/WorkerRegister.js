// import React, { useState } from "react";

// function WorkerRegister() {

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     skill: "",
//     location: ""
//   });

//   const handleChange = (e) => {
//     setForm({...form,[e.target.name]:e.target.value});
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert("Worker Registered Successfully!");
//   };

//   return (

//     <div className="register-container">

//       <h2>Worker Registration</h2>

//       <form onSubmit={handleSubmit} className="register-form">

//         <input
//           type="text"
//           placeholder="Full Name"
//           name="name"
//           onChange={handleChange}
//           required
//         />

//         <input
//           type="tel"
//           placeholder="Phone Number"
//           name="phone"
//           onChange={handleChange}
//           required
//         />

//         <select name="skill" onChange={handleChange} required>

//           <option value="">Select Skill</option>
//           <option>Mason</option>
//           <option>Plumber</option>
//           <option>Electrician</option>
//           <option>Painter</option>
//           <option>Carpenter</option>

//         </select>

//         <input
//           type="text"
//           placeholder="Location"
//           name="location"
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Register</button>

//       </form>

//     </div>

//   );
// }

// export default WorkerRegister;


import React, { useState } from "react";
import "./worker.css";

function WorkerRegister() {

const [worker,setWorker]=useState({
name:"",
phone:"",
skill:"",
location:""
})

const handleChange=(e)=>{
setWorker({...worker,[e.target.name]:e.target.value})
}

const handleSubmit=(e)=>{
e.preventDefault()
console.log(worker)
}

return (

<div className="worker-container">

<h2 className="title">Worker Registration</h2>

<form className="worker-form" onSubmit={handleSubmit}>

<input
type="text"
placeholder="Full Name"
name="name"
onChange={handleChange}
/>

<input
type="text"
placeholder="Phone Number"
name="phone"
onChange={handleChange}
/>

<select
name="skill"
onChange={handleChange}
>

<option>Select Skill</option>
<option>Mason</option>
<option>Plumber</option>
<option>Electrician</option>
<option>Carpenter</option>
<option>Driver</option>

</select>

<input
type="text"
placeholder="Location"
name="location"
onChange={handleChange}
/>

<input type="file"/>

<button type="submit">
Register
</button>

</form>

</div>

)

}

export default WorkerRegister